// DADOS COMPLETOS DOS TRABALHOS
        const projectsData = {
            'humanas': {
                title: 'Simulação de Debate da ONU - DPO Israel',
                area: 'Ciências Humanas',
                type: 'Debate Simulado',
                date: '12 Set, 2025',
                grade: 'D',
                ref: 'documents/DPO - Israel.pdf',
                icon: 'people-outline',
                content: `
                    <h3>Garantindo a ajuda humanitária na Faixa de Gaza</h3>
                    <img src="imgs/DPO1.jpg" alt="Simulação de Debate da ONU 1" class="project-image">
                    <img src="imgs/DPO2.jpg" alt="Simulação de Debate da ONU 2" class="project-image">
                `
            },
            'natureza': {
                title: 'Relatividade e Quântica: Anotações no Caderno',
                area: 'Ciências da Natureza',
                type: 'Relatório',
                date: '05 Nov, 2025',
                grade: 'D',
                ref: 'documents/Relatividade e Quântica - Caderno Imagens.docx',
                icon: 'leaf-outline',
                content: `
                    <h3>Imagens referentes as anotações no caderno</h3>
                    <img src="imgs/relatividade_quantica_1.jpg" alt="Anotações de Relatividade e Quântica" class="project-image">
                    <img src="imgs/relatividade_quantica_2.jpg" alt="Anotações de Relatividade e Quântica" class="project-image">
                    <img src="imgs/relatividade_quantica_1.jpg" alt="Anotações de Relatividade e Quântica" class="project-image">
                `
            },
            'matematica': {
                title: 'Estatística Aplicada ao Trânsito Urbano',
                area: 'Matemática',
                type: 'Respostas de Exercícios',
                date: '05 Nov, 2024',
                grade: 'D',
                ref: 'imgs/probabilidade 35 a 41.jpeg',
                icon: 'stats-chart-outline',
                content: `
                    <h3>Probabilidade - Questões: 35, 39, 40 e 41</h3>
                    <img src="imgs/probabilidade 35 a 41.jpeg" alt="Questões de Probabilidade - 35 a 41" class="project-image">
                `
            },
            'linguagens': {
                title: 'Business World',
                area: 'Linguagens',
                type: 'Produção Textual',
                date: '9 Out, 2025',
                grade: 'D',
                ref: 'documents/Business World.docx',
                icon: 'mic-outline',
                content: `
                    <h3>Part 1 - Questions</h3>
                    <p>This vacancy/job is about...</p>
                    <p> This job is about developing and maintaining large-scale cloud services and software solutions for Microsoft 365, including Teams, SharePoint, and Exchange.</p>
                    <p>It is in (local)...</p>
                    <p>It is a remote position at Microsoft, allowing you to work from home.</p>
                    <p>You need to have a...</p>
                    <p>You need to have a Bachelor's degree in Computer Science, Engineering, or equivalent experience.</p>
                    <p>The main roles are (tasks)...</p>
                    <p>The main roles are designing and implementing scalable software services, writing clean and well-tested code, collaborating with teams, mentoring junior engineers, and ensuring service reliability.</p>
                    <p>You need to have experience in...</p>
                    <p>You need to have experience in software design, backend service development, and using programming languages like C++, C#, Java, or Python.</p>
                    <p>You need to know about...</p>
                    <p>You need to know about cloud services (especially Azure), distributed systems, DevOps, and agile development processes.</p>
                    <p>You need to be...</p>
                    <p>You need to be motivated, collaborative, analytical, responsible, and have a growth mindset.</p>

                    <h3>Part 2 - Personal Introduction</h3>
                    <p>Good morning! My name is Arthur Novais, and I’m excited to apply for the Software Engineer position at Microsoft 365.
                    I come from Brazil and recently graduated in Information Technology, where I developed a strong foundation in programming
                    and systems analysis. I have experience coding in Python and Java, and I’m passionate about building reliable, user-focused
                    software solutions. Although I’m at an early stage of my career, I’m eager to contribute with my technical knowledge, dedication,
                    and enthusiasm for learning. I’m particularly interested in Microsoft because of its commitment to innovation, diversity, 
                    and professional growth. Thank you for considering my application, I’m available to start immediately and would be thrilled 
                    to grow as part of the Microsoft 365 team.</p>

                `
            },
            'tecnica': {
                title: 'Sistema de Gestão Escolar Web',
                area: 'Formação Técnica',
                type: 'Certificações',
                date: '29 Nov, 2025',
                grade: 'D',
                ref: 'documents/Certificados.docx',
                icon: 'code-slash-outline',
                content: `
                    <h3>Comprovante dos Certificados</h3>
                    <img src="imgs/Certificado1.jpg" alt="Certificado de PowerBI" class="project-image">
                    <img src="imgs/Certificado2.jpg" alt="Certificado de Git e GitHub" class="project-image">
                `
            }
        };

        function loadProject(key, element) {
            // 1. Atualizar Menu Ativo
            if(element) {
                document.querySelectorAll('.discipline-item').forEach(item => item.classList.remove('active'));
                element.classList.add('active');
            }

            // 2. Pegar dados
            const data = projectsData[key];
            const container = document.getElementById('mainContainer');

            // 3. Animação de Saída (Fade Out)
            const oldContent = container.querySelector('.project-full-view');
            if(oldContent) {
                oldContent.style.opacity = '0';
                oldContent.style.transform = 'translateY(-20px)';
            }

            // 4. Renderizar Novo Conteúdo (com delay curto para transição)
            setTimeout(() => {
                container.innerHTML = `
                    <div class="project-full-view">
                        <header class="project-header">
                            <span class="project-type-badge">${data.type}</span>
                            <h1 class="project-title">${data.title}</h1>
                            
                            <div class="project-meta">
                                <div class="meta-item">
                                    <ion-icon name="school-outline"></ion-icon> ${data.area}
                                </div>
                                <div class="meta-item">
                                    <ion-icon name="calendar-outline"></ion-icon> ${data.date}
                                </div>
                                <div class="meta-item grade-highlight">
                                    <ion-icon name="ribbon-outline"></ion-icon> Nota: ${data.grade}
                                </div>
                            </div>
                        </header>

                        <div class="project-body">
                            ${data.content}
                        </div>

                        <footer class="project-footer">
                            <div style="color: #666; font-size: 0.9rem;">
                                Orientador: Prof. Responsável
                            </div>
                            <a href="${data.ref}" class="btn-download" download>
                                <ion-icon name="download-outline"></ion-icon> Baixar Documento PDF
                            </a>
                        </footer>      
                    </div>
                `;

                // Forçar reflow para ativar animação de entrada
                const newContent = container.querySelector('.project-full-view');
                
                // Pequeno delay técnico para garantir que o DOM renderizou antes de mudar a opacidade
                requestAnimationFrame(() => {
                    newContent.style.opacity = '1';
                    newContent.style.transform = 'translateY(0)';
                }); 

            }, 300); // Tempo da animação de saída
        }

        // Inicializar
        document.addEventListener('DOMContentLoaded', () => {
            const firstItem = document.querySelector('.discipline-item');
            loadProject('humanas', firstItem);
        });