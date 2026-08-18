/ JavaScript Document: Lógica de Interatividade, Animações e Bio-Calculadora

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Sticky & Scroll Background
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Fechar menu mobile ao clicar em um item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 3. Counter Animated Stats Number Effect
    const statNums = document.querySelectorAll('.stat-num');
    let animated = false;

    const animateStats = () => {
        const triggerBottom = window.innerHeight * 0.85;
        const statsBar = document.querySelector('.stats-bar');

        if (statsBar && statsBar.getBoundingClientRect().top < triggerBottom && !animated) {
            statNums.forEach(num => {
                const target = +num.getAttribute('data-target');
                let count = 0;
                const speed = target / 40; // Duração da animação

                const updateCount = () => {
                    count += speed;
                    if (count < target) {
                        num.innerText = Math.ceil(count);
                        setTimeout(updateCount, 30);
                    } else {
                        num.innerText = target;
                    }
                };
                updateCount();
            });
            animated = true;
        }
    };

    window.addEventListener('scroll', animateStats);
    animateStats(); // Teste inicial

    // 4. Interactive Tabs para Mapeamento de Danos
    const sysTabs = document.querySelectorAll('.sys-tab');
    const sysContents = document.querySelectorAll('.sys-content');

    sysTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remover classe ativa de todas as abas
            sysTabs.forEach(t => t.classList.remove('active'));
            sysContents.forEach(c => c.classList.remove('active'));

            // Adicionar ativa na clicada
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // 5. Bio-Simulador / Calculadora de Risco Interativa
    const btnCalcular = document.getElementById('btnCalcular');
    const tempoUsoSelect = document.getElementById('tempoUso');
    const scoreCircle = document.getElementById('scoreCircle');
    const scoreNum = document.getElementById('scoreNum');
    const riskTitle = document.getElementById('riskTitle');
    const riskDesc = document.getElementById('riskDesc');
    const riskBar = document.getElementById('riskBar');

    if (btnCalcular) {
        btnCalcular.addEventListener('click', () => {
            let score = 0;

            // Peso pelo tempo de uso
            const tempoVal = parseInt(tempoUsoSelect.value);
            if (tempoVal === 1) score += 25;
            if (tempoVal === 2) score += 50;
            if (tempoVal === 3) score += 75;

            // Pesos por substâncias selecionadas
            const subTesto = document.getElementById('sub-testo').checked;
            const subOrais = document.getElementById('sub-orais').checked;
            const subInsulina = document.getElementById('sub-insulina').checked;
            const subGh = document.getElementById('sub-gh').checked;

            if (subTesto) score += 15;
            if (subOrais) score += 20;
            if (subInsulina) score += 35; // Alta gravidade
            if (subGh) score += 15;

            // Normalização do score (Max 100)
            if (score > 100) score = 100;

            // Atualização Visual do Painel de Resultados
            scoreNum.innerText = score + '%';
            riskBar.style.width = score + '%';

            // Classificação de Risco
            if (score < 40) {
                scoreCircle.style.borderColor = '#ffb703';
                scoreCircle.style.color = '#ffb703';
                riskBar.style.backgroundColor = '#ffb703';
                riskTitle.innerText = 'RISCO MODERADO A ELEVADO';
                riskTitle.style.color = '#ffb703';
                riskDesc.innerText = 'Mesmo em curtos períodos, a supressão do eixo hormonal natural e a sobrecarga metabólica ocorrem instantaneamente.';
            } else if (score >= 40 && score < 75) {
                scoreCircle.style.borderColor = '#ff6b00';
                scoreCircle.style.color = '#ff6b00';
                riskBar.style.backgroundColor = '#ff6b00';
                riskTitle.innerText = 'RISCO SEVERO DE LESÃO ORGANICA';
                riskTitle.style.color = '#ff6b00';
                riskDesc.innerText = 'Probabilidade altíssima de hipertrofia ventricular, alterações lipídicas profundas, toxicidade hepática e colapso do sistema endócrino.';
            } else {
                scoreCircle.style.borderColor = '#ff2a2a';
                scoreCircle.style.color = '#ff2a2a';
                riskBar.style.backgroundColor = '#ff2a2a';
                riskTitle.innerText = 'PERIGO CRÍTICO / RISCO VITAL ELEVADO';
                riskTitle.style.color = '#ff2a2a';
                riskDesc.innerText = 'Combinação extremamente perigosa. Risco imediato de choque hipoglicêmico, arritmias fatais, cardiomiopatia irreversível e morte súbita.';
            }
        });
    }
});