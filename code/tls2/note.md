```sh
# 为CA生成私钥
openssl genrsa -des3 -out tls2/ca-private-key.key 2048
# 使用私钥生成根证书
openssl req -x509 -new -nodes -key tls2/ca-private-key.key -sha256 -days 365 -out tls2/ca-certificate.cert
# 为特定服务生成私钥
openssl genrsa -out tls2/producer-private-key.key 2048
openssl req -new -key tls2/producer-private-key.key -out tls2/producer.csr
openssl x509 -req -in tls2/producer.csr -CA tls2/ca-certificate.cert -CAkey tls2/ca-private-key.key -CAcreateserial -out tls2/producer-certificate.cert -days 365 -sha256
```
