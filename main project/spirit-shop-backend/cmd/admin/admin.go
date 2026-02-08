package main

import (
	"context"
	"fmt"
	"html/template"
	"log"
	"net/http"
	"strings"

	"github.com/jackc/pgx/v5/pgxpool"
)

var (
	pool *pgxpool.Pool
	tmpl *template.Template
)

const htmlTemplate = `
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>SQL Admin Panel</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #f7f7f7; }
        textarea { width: 100%; height: 150px; font-family: monospace; font-size: 14px; padding: 10px; box-sizing: border-box; }
        table { border-collapse: collapse; width: 100%; margin-top: 20px; background: white; }
        th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
        th { background: #eee; }
        .error { color: red; font-weight: bold; background: #ffebee; padding: 10px; border-radius: 4px; }
        .success { color: green; font-weight: bold; background: #e8f5e8; padding: 10px; border-radius: 4px; }
        input[type=submit] { padding: 12px 24px; font-size: 16px; margin-top: 15px; background: #1976d2; color: white; border: none; border-radius: 4px; cursor: pointer; }
        input[type=submit]:hover { background: #1565c0; }
    </style>
</head>
<body>
    <h1>SQL Admin Panel</h1>
    
    <form method="post">
        <textarea name="query" placeholder="Введи любой SQL-запрос..." required>{{.Query}}</textarea><br>
        <input type="submit" value="Выполнить запрос">
    </form>

    {{if .Error}}
        <p class="error">{{.Error}}</p>
    {{end}}

    {{if .SuccessMsg}}
        <p class="success">{{.SuccessMsg}}</p>
    {{end}}

    {{if .Rows}}
        <h2>Результат ({{len .Rows}} строк):</h2>
        <table>
            <thead>
                <tr>
                    {{range .Columns}}
                        <th>{{.}}</th>
                    {{end}}
                </tr>
            </thead>
            <tbody>
                {{range .Rows}}
                    <tr>
                        {{range .}}
                            <td>{{if eq . "<nil>"}}&lt;nil&gt;{{else}}{{.}}{{end}}</td>
                        {{end}}
                    </tr>
                {{end}}
            </tbody>
        </table>
    {{end}}

    {{if and (not .Rows) (not .SuccessMsg) (not .Error) .Query}}
        <p><em>Запрос выполнен, но ничего не вернул (возможно, это INSERT/UPDATE/DELETE без RETURNING).</em></p>
    {{end}}
</body>
</html>
`

func main() {
	dsn := "postgres://admin:password@localhost:7000/spirit_shop?sslmode=disable"
	var err error
	pool, err = pgxpool.New(context.Background(), dsn)
	if err != nil {
		log.Fatalf("Unable to connect to database: %v", err)
	}
	defer pool.Close()

	if err = pool.Ping(context.Background()); err != nil {
		log.Fatalf("Ping failed: %v", err)
	}
	log.Println("Connected to PostgreSQL")

	tmpl = template.Must(template.New("page").Parse(htmlTemplate))

	http.HandleFunc("/admin", adminHandler)
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path != "/" {
			http.NotFound(w, r)
			return
		}
		http.Redirect(w, r, "/admin", http.StatusFound)
	})

	log.Println("Админка запущена: http://localhost:8090/admin")
	log.Fatal(http.ListenAndServe(":8090", nil))
}

func adminHandler(w http.ResponseWriter, r *http.Request) {
	data := struct {
		Query      string
		Rows       [][]string
		Columns    []string
		Affected   int64
		Error      string
		SuccessMsg string
	}{}

	if r.Method == http.MethodPost {
		query := strings.TrimSpace(r.FormValue("query"))
		data.Query = query

		if query == "" {
			data.Error = "Запрос не может быть пустым"
		} else {
			rows, err := pool.Query(context.Background(), query)
			if err != nil {
				tag, execErr := pool.Exec(context.Background(), query)
				if execErr != nil {
					data.Error = fmt.Sprintf("Ошибка выполнения запроса: %v", execErr)
				} else {
					data.Affected = tag.RowsAffected()
					data.SuccessMsg = fmt.Sprintf("Успешно! Затронуто строк: %d", tag.RowsAffected())
				}
			} else {
				defer rows.Close()

				fields := rows.FieldDescriptions()
				data.Columns = make([]string, len(fields))
				for i, f := range fields {
					data.Columns[i] = string(f.Name)
				}

				for rows.Next() {
					values, _ := rows.Values()
					row := make([]string, len(values))
					for i, v := range values {
						if v == nil {
							row[i] = "<nil>"
						} else {
							row[i] = fmt.Sprint(v)
						}
					}
					data.Rows = append(data.Rows, row)
				}
				if rows.Err() != nil {
					data.Error = fmt.Sprintf("Ошибка при чтении результата: %v", rows.Err())
				}
			}
		}
	}

	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	err := tmpl.Execute(w, data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}
