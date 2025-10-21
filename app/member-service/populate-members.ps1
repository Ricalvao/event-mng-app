# PowerShell script to login as Capullo and populate members
$loginHeaders = @{ "Content-Type" = "application/json" }
$loginBody = @{ nickname = "Capullo"; password = "calvinho123" } | ConvertTo-Json
$response = Invoke-RestMethod -Uri "http://localhost:3002/login" -Method POST -Headers $loginHeaders -Body $loginBody
$token = $response.token
$headers = @{ "Content-Type" = "application/json"; "Authorization" = "Bearer $token" }

$body = @'
{
  "name": "Joana Silva",
  "nickname": "Joni",
  "display_name": "Joni",
  "instrument": "Guitarra",
  "voice": "Mezzo",
  "hierarchy": "caloiro",
  "is_active": true,
  "is_direcao": true,
  "is_admin": false,
  "phone": "+351987654321",
  "email": "joana@example.pt",
  "date_of_birth": "2003-05-12",
  "date_of_entry": "2024-02-01",
  "date_of_veterano": null,
  "date_of_anciao": null,
  "padrinho_id": 1,
  "password_hash": "$2b$12$vq0zuTaeIO6wSxIuoOHF1OFAOF5XuVSCclAo51n6zz9wFyGrvuGr2"
}
'@
Invoke-RestMethod -Uri "http://localhost:3001/members" -Method POST -Headers $headers -Body $body

$body = @'
{
  "name": "Pedro Gon\u00e7alves",
  "nickname": "PG",
  "display_name": "Pedro \"PG\" Gon\u00e7alves",
  "instrument": "Violino",
  "voice": "Voz 2",
  "hierarchy": "caloiro",
  "is_active": true,
  "is_direcao": false,
  "is_admin": false,
  "phone": "+351901112223",
  "email": "pedro@example.pt",
  "date_of_birth": "2004-09-10",
  "date_of_entry": "2024-03-01",
  "date_of_veterano": null,
  "date_of_anciao": null,
  "padrinho_id": 1,
  "password_hash": "$2b$12$QhBtmgdcoCj3nBEp5hEOUuDM/y1T8pMEIsm2.8TYZTt/oUnN.Wlf6"
}
'@
Invoke-RestMethod -Uri "http://localhost:3001/members" -Method POST -Headers $headers -Body $body
