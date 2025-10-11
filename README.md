  docker run --name mysql-container \
    -e MYSQL_ROOT_PASSWORD=password \
    -p 3306:3306 \
    -d mysql:8.0

    docker exec -it mysql-container mysql -uroot -ppassword --default-character-set=utf8mb4
    docker exec -it mysql-container mysql -u root -p --default-character-set=utf8mb4
     mysql -u root -p 
      docker exec -it mysql-container env LANG=C.UTF-8 mysql -u root -ppassword --default-character-set=utf8mb4 mydb