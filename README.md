# Expense Tracker - Four Container DevOps Demo

Four containers, matching the requested layout:
- `expense-app`: Node.js Expense Tracker API + web UI, stores data in a Docker volume.
- `expense-jenkins`: Jenkins controller with Docker CLI/Compose and Docker socket access.
- `expense-nginx`: Nginx reverse proxy on host port 80.
- `expense-portainer`: Portainer Docker management UI on host port 9000.

## Important before starting
Your earlier Movie Recommender screenshot already showed services using host ports 80, 8081 and 9000. Stop those old containers first only if you are sure you no longer need them. This project uses those same host ports, so they cannot run simultaneously with the old services on the same ports.

In PowerShell, inspect existing containers:
```powershell
docker ps
```
If you want to stop the old Movie Recommender containers:
```powershell
docker stop movie-app movie-jenkins movie-nginx movie-portainer
```
Do not remove them or their volumes unless you have backed up anything important.

## Start
From this project folder:
```powershell
docker compose up -d --build
docker ps --filter "name=expense-" --format "table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}"
```

Open:
- Expense Tracker: http://localhost
- Jenkins: http://localhost:8081
- Portainer: http://localhost:9000

Get the initial Jenkins password:
```powershell
docker exec expense-jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

## Jenkins job
Create a Pipeline job using Pipeline script from SCM, choose Git, set your GitHub repository URL, branch `*/main`, script path `Jenkinsfile`. The Jenkinsfile builds and deploys the app and Nginx services.

For GitHub webhook automation, configure `http(s)://YOUR_PUBLIC_JENKINS_URL/github-webhook/` and enable the GitHub hook trigger. A Jenkins instance accessible only at localhost cannot receive GitHub webhooks.

## Screenshot command
```powershell
docker ps --filter "name=expense-" --format "table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}"
```

## Notes
This is a student demo, not production hardened. The Jenkins container has access to the Docker socket, which effectively grants control over the Docker host. Do not expose Jenkins or Portainer publicly without proper security. Change credentials and secure the services before any real deployment.
