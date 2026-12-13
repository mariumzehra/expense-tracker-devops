pipeline {
  agent any
  options { timestamps(); disableConcurrentBuilds() }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Build Expense App') { steps { sh 'docker compose build expense-app' } }
    stage('Deploy Expense App') { steps { sh 'docker compose up -d expense-app expense-nginx' } }
    stage('Verify') {
      steps {
        sh '''
          for i in $(seq 1 20); do
            if curl -fsS http://expense-nginx/api/health >/dev/null; then
              echo "Expense Tracker is healthy"
              exit 0
            fi
            sleep 3
          done
          docker compose logs --tail=80 expense-app expense-nginx
          exit 1
        '''
      }
    }
  }
  post {
    always { sh 'docker ps --filter name=expense-' }
    success { echo 'Expense Tracker deployment successful.' }
  }
}