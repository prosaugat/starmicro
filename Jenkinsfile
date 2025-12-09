pipeline {
    agent any

    stages {
        
        stage('Checkout') {
            steps {
                cleanWs()
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build React App') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Deploy to Remote Server') {
            steps {
                sshagent(['remote-jenkins-testsrv']) {
                    sh """
                        # Deploy into the correct nginx folder
                        rsync -avz --delete ./dist/ saugat@98.70.9.65:/var/www/starmicro/dist/
                    """
                }
            }
        }
    }
}
