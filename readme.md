# nginx-static-balancer

Use the content from nginx.conf

Navigate to the **server** folder and run:

```shell
  docker build . -t myserver
  docker run -p 1111:3000 -d myserver
  docker run -p 2222:3000 -d myserver
  docker run -p 3333:3000 -d myserver
  docker run -p 4444:3000 -d myserver
```
