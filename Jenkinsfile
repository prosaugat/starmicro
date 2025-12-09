pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                cleanWs()
                checkout scm
            }
        }

        stage('Deploy to Remote Server') {
            steps {
                sshagent(['remote-jenkins-testsrv']) {
                    sh """
                        rsync -avz --delete --exclude='.git' ./ saugat@98.70.9.65:/var/www/starmicro/
                        ssh -o StrictHostKeyChecking=no saugat@98.70.9.65 "cd /var/www/starmicro && chmod +x deploy.sh && ./deploy.sh"
                    """
                }
            }
        }

    }
}
