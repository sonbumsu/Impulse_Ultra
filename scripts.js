// ================= LOGIN PAGE =================
if (document.body.classList.contains('login-page')) {
    const loginForm = document.getElementById('loginForm');
    const loginBtn = document.querySelector('.login-btn');
    const ultraText = document.querySelector('.ultra-text');
    const ultraImage = document.querySelector('.ultra-image');
    const fistContainer = document.querySelector('.fist-container');
    const idInput = document.getElementById('idInput');
    const passwordInput = document.getElementById('password');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const id = idInput.value.trim();
        const password = passwordInput.value.trim();

        if (!id || !password) {
            alert('아이디와 비밀번호를 입력해주세요.');
            return;
        }

        loginBtn.classList.add('loading');

        setTimeout(function() {
            const isLoginSuccessful = true;

            if (isLoginSuccessful) {
                loginBtn.classList.remove('loading');
                fistContainer.classList.add('animate-fist');
                
                setTimeout(function() {
                    ultraText.classList.add('animate-ultra');
                    ultraImage.src = "images/ultra2.png";
                }, 350);

                setTimeout(function() {
                    window.location.href = "main.html";
                }, 2200);
            } else {
                loginBtn.classList.remove('loading');
                alert('로그인에 실패했습니다.');
            }
        }, 500);
    });
}

// ================= MAIN PAGE =================
if (document.body.classList.contains('main-page')) {
    function goToMeasure() { 
        window.location.href = "measure.html"; 
    }

    function goToRanking() { 
        window.location.href = "ranking.html"; 
    }

    function goToExplanation() { 
        window.location.href = "explanation.html"; 
    }

    window.goToMeasure = goToMeasure;
    window.goToRanking = goToRanking;
    window.goToExplanation = goToExplanation;
}

// ================= MEASURE PAGE =================
if (document.body.classList.contains('measure-page')) {
    let records = [];

    window.addEventListener('DOMContentLoaded', function() {
        const bgImages = ['images/bg2.png', 'images/bg3.png', 'images/bg4.png'];
        const randomIndex = Math.floor(Math.random() * bgImages.length);
        document.getElementById('randomBg').src = bgImages[randomIndex];
    });

    function startMeasure() {
        const score = Math.floor(Math.random() * 200) + 1;
        document.getElementById("score").innerText = score + "p";

        records.unshift(score);
        if (records.length > 5) {
            records = records.slice(0, 5);
        }

        updateRecent();
        updateAverage();
    }

    function resetMeasure() {
        document.getElementById("score").innerText = "XXXp";
        records = [];
        updateRecent();
        updateAverage();
    }

    function updateRecent() {
        const recentEl = document.getElementById("recent");
        
        if (records.length === 0) {
            recentEl.innerText = "측정 기록이 없습니다.";
            recentEl.className = "empty";
            return;
        }
        
        recentEl.innerHTML = records.map((v, i) => `${i + 1}. ${v}p`).join("<br>");
        recentEl.className = "record";
    }

    function updateAverage() {
        const avgEl = document.getElementById("avg");
        
        if (records.length === 0) {
            avgEl.innerText = "측정 기록이 없습니다.";
            avgEl.className = "empty";
            return;
        }
        
        const best = Math.max(...records);
        const recentAvg = Math.round(records.reduce((a, b) => a + b, 0) / records.length);

        avgEl.innerHTML = `최고 기록: ${best}p<br>최근 평균: ${recentAvg}p<br>전체 평균: ${recentAvg}p`;
        avgEl.className = "record";
    }

    function gomain() {
        window.location.href = "main.html";
    }

    window.startMeasure = startMeasure;
    window.resetMeasure = resetMeasure;
    window.gomain = gomain;
}

// ================= RANKING PAGE =================
if (document.body.classList.contains('ranking-page')) {
    window.addEventListener('DOMContentLoaded', function() {
        loadRankingData();
    });

    function loadRankingData() {
        const userBestScore = localStorage.getItem('userBestScore') || 'XXX';
        document.getElementById('userScore').innerText = userBestScore;

        const rankings = JSON.parse(localStorage.getItem('rankings')) || [
            { name: 'Player1', score: 1980000000 },
            { name: 'Player2', score: 195 },
            { name: 'Player3', score: 187 },
            { name: 'Player4', score: 175 }
        ];

        for (let i = 0; i < 4; i++) {
            if (rankings[i]) {
                document.getElementById(`rank${i + 1}Name`).innerText = rankings[i].name;
                document.getElementById(`rank${i + 1}Score`).innerText = rankings[i].score + 'p';
            }
        }
    }

    function gomain() {
        window.location.href = "main.html";
    }

    window.gomain = gomain;
}