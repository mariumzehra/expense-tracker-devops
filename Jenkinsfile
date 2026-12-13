
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Expense Tracker GitHub checkout successful'
            }
        }

        stage('Environment Check') {
            steps {
                bat 'git --version'
                bat 'docker --version'
                bat 'docker compose version'
            }
        }

        stage('Validate Project') {
            steps {
                bat 'dir'
                bat 'if not exist app\\Dockerfile exit /b 1'
                bat 'if not exist docker-compose.yml exit /b 1'
            }
        }

        stage('Docker Build') {
            steps {
                bat 'docker compose build expense-app'
            }
        }

        stage('Deploy') {
            steps {
                bat 'docker compose up -d expense-app expense-nginx'
            }
        }

        stage('Verify') {
            steps {
                bat 'docker compose ps'
                bat 'docker ps --filter "name=expense-"'
            }
        }
    }

    post {
        always {
            bat 'docker ps --filter "name=expense-"'
        }

        success {
            echo 'Expense Tracker deployment successful!'
        }

        failure {
            echo 'Expense Tracker pipeline failed. Check Console Output.'
        }
    }
}
