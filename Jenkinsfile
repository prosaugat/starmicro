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
                sh '''
                    npm install
                '''
            }
        }

        stage('Build React App') {
            steps {
                sh '''
                    # For Vite
                    npm run build

                    # If using Create React App, use:
                    # npm run build
                '''
            }
        }

        stage('Deploy to Remote Server') {
            steps {
                sshagent(['remote-jenkins-testsrv']) {
                    sh """
                        # Deploy only built frontend files
                        
                        # For Vite (dist)
                        rsync -avz --delete ./dist/ saugat@98.70.9.65:/var/www/starmicro/

                        # For Create React App (uncomment and replace dist -> build)
                        # rsync -avz --delete ./build/ saugat@98.70.9.65:/var/www/starmicro/
                    """
                }
            }
        }
    }
}
