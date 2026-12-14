pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Automated Testing') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t rosineigihozo/rosine_2026_exam:${BUILD_NUMBER} .'
            }
        }
    }

    post {
        success {
            echo 'BMI Calculator pipeline completed successfully!'
        }
        failure {
            echo 'BMI Calculator pipeline failed. Check the console output.'
        }
    }
}
