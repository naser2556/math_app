<?php
/*
Template Name: آزمون آنلاین فصل دوم ریاضی نهم ویژه امتحان نهایی
*/

// --- PHP Logic for User Session ---
// Start session to access user information
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

// Check user login status (This is now just for the header, not for quiz access)
$is_user_logged_in = isset($_SESSION['user_id']) && !empty($_SESSION['user_id']);
$user_fullname = isset($_SESSION['user_fullname']) ? htmlspecialchars($_SESSION['user_fullname']) : 'حساب کاربری';
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>آزمون آنلاین فصل دوم ریاضی نهم - اعداد حقیقی | دانشدان</title>
    
    <!-- External Libraries -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap">
    <script src="https://polyfill.io/v3/polyfill.min.js?features=es6"></script>
    <script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
    <script>
        window.MathJax = {
            tex: {
                inlineMath: [['$', '$'], ['\\(', '\\)']] ,
                displayMath: [['$$', '$$'], ['\\[', '\\]']]
            },
            chtml: {
                scale: 1.1,
                fontURL: 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/output/chtml/fonts/woff-v2'
            }
        };
    </script>
    
    <!-- Main Styles -->
    <style>
        /* --- Root Variables --- */
        :root {
            --primary: #2563EB; --primary-dark: #1E40AF; --secondary: #0EA5E9; --accent: #F59E0B; --accent-light: #FBBF24;
            --background: #F0F9FF; --card-bg: rgba(255, 255, 255, 0.95); --text: #0F172A; --text-light: #64748B; --white: #FFFFFF;
            --success: #22C55E; --error: #EF4444; --warning: #F59E0B;
            --shadow-sm: 0 4px 6px rgba(0, 0, 0, 0.05); --shadow: 0 10px 25px rgba(0, 0, 0, 0.1); --shadow-lg: 0 20px 40px rgba(0, 0, 0, 0.15);
            --gradient: linear-gradient(135deg, var(--primary), var(--secondary)); --border-radius: 16px; --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* --- General & Navbar Styles --- */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Vazirmatn', sans-serif; background: var(--background); color: var(--text); line-height: 1.7; overflow-x: hidden; font-weight: 400; width: 100%; min-height: 100vh; }
        .navbar { background: var(--white); padding: 0.8rem 0; position: sticky; top: 0; z-index: 1000; box-shadow: var(--shadow); width: 100%; border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
        .navbar-container { width: 95%; max-width: 1400px; margin: 0 auto; padding: 0 1rem; display: flex; justify-content: space-between; align-items: center; }
        .navbar-brand { font-size: 1.5rem; font-weight: 700; color: var(--primary); text-decoration: none; display: flex; align-items: center; gap: 0.5rem; }
        .navbar-nav { display: flex; align-items: center; gap: 2rem; }
        .nav-link { color: var(--text); text-decoration: none; font-weight: 500; transition: var(--transition); padding: 0.5rem 1rem; border-radius: 8px; }
        .nav-link:hover { background: var(--background); color: var(--primary); }
        .user-menu { position: relative; }
        .user-button { background: var(--gradient); color: var(--white); border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-weight: 500; transition: var(--transition); }
        .user-button:hover { transform: translateY(-2px); box-shadow: var(--shadow); }

        /* --- Quiz Container Styles --- */
        .quiz-container { max-width: 1200px; margin: 2rem auto; padding: 0 1rem; }
        .quiz-header { background: var(--white); border-radius: var(--border-radius); padding: 2rem; margin-bottom: 2rem; box-shadow: var(--shadow); text-align: center; }
        .quiz-title { font-size: 2rem; font-weight: 700; color: var(--primary); margin-bottom: 1rem; }
        .quiz-subtitle { color: var(--text-light); font-size: 1.1rem; margin-bottom: 1.5rem; }
        .quiz-info { display: flex; justify-content: center; gap: 2rem; flex-wrap: wrap; }
        .info-item { display: flex; align-items: center; gap: 0.5rem; color: var(--text-light); }
        .info-item i { color: var(--primary); }

        /* --- Timer Styles --- */
        .timer-container { background: var(--white); border-radius: var(--border-radius); padding: 1.5rem; margin-bottom: 2rem; box-shadow: var(--shadow); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
        .timer { background: var(--gradient); color: var(--white); padding: 1rem 2rem; border-radius: 12px; font-size: 1.2rem; font-weight: 600; display: flex; align-items: center; gap: 0.5rem; }
        .timer.warning { background: linear-gradient(135deg, var(--warning), #F97316); }
        .timer.danger { background: linear-gradient(135deg, var(--error), #DC2626); animation: pulse 1s infinite; }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }

        /* --- Question Styles --- */
        .question-container { background: var(--white); border-radius: var(--border-radius); padding: 2rem; margin-bottom: 2rem; box-shadow: var(--shadow); }
        .question-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 2px solid var(--background); }
        .question-number { background: var(--primary); color: var(--white); padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; }
        .question-text { font-size: 1.1rem; line-height: 1.8; margin-bottom: 1.5rem; }
        .question-image { max-width: 100%; height: auto; border-radius: 8px; margin: 1rem 0; box-shadow: var(--shadow-sm); }

        /* --- Answer Options Styles --- */
        .options-container { display: grid; gap: 1rem; }
        .option { background: var(--background); border: 2px solid transparent; border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer; transition: var(--transition); display: flex; align-items: center; gap: 1rem; }
        .option:hover { border-color: var(--primary); background: rgba(37, 99, 235, 0.05); transform: translateY(-2px); }
        .option.selected { border-color: var(--primary); background: rgba(37, 99, 235, 0.1); }
        .option input[type="radio"] { display: none; }
        .option-label { font-weight: 500; cursor: pointer; flex: 1; }
        .option-letter { background: var(--primary); color: var(--white); width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem; }

        /* --- Navigation Styles --- */
        .navigation-container { background: var(--white); border-radius: var(--border-radius); padding: 2rem; box-shadow: var(--shadow); }
        .nav-buttons { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
        .nav-btn { background: var(--gradient); color: var(--white); border: none; padding: 1rem 2rem; border-radius: 12px; font-weight: 600; cursor: pointer; transition: var(--transition); display: flex; align-items: center; gap: 0.5rem; }
        .nav-btn:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
        .nav-btn:disabled { background: var(--text-light); cursor: not-allowed; transform: none; }
        .nav-btn.secondary { background: var(--text-light); }
        .submit-btn { background: linear-gradient(135deg, var(--success), #16A34A); }

        /* --- Progress Bar Styles --- */
        .progress-container { margin-bottom: 2rem; }
        .progress-bar { background: var(--background); border-radius: 12px; height: 8px; overflow: hidden; }
        .progress-fill { background: var(--gradient); height: 100%; transition: width 0.3s ease; }

        /* --- Modal Styles --- */
        .modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 2000; }
        .modal-content { background: var(--white); border-radius: var(--border-radius); padding: 2rem; max-width: 500px; width: 90%; margin: 2rem auto; text-align: center; box-shadow: var(--shadow-lg); }
        .modal-title { font-size: 1.5rem; font-weight: 700; color: var(--primary); margin-bottom: 1rem; }
        .modal-text { color: var(--text-light); margin-bottom: 2rem; }
        .modal-buttons { display: flex; gap: 1rem; justify-content: center; }
        .modal-btn { padding: 0.75rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer; transition: var(--transition); border: none; }
        .modal-btn.primary { background: var(--primary); color: var(--white); }
        .modal-btn.secondary { background: var(--text-light); color: var(--white); }

        /* --- Responsive Design --- */
        @media (max-width: 768px) {
            .navbar-container { flex-direction: column; gap: 1rem; }
            .quiz-info { flex-direction: column; gap: 1rem; }
            .timer-container { flex-direction: column; text-align: center; }
            .nav-buttons { flex-direction: column; }
            .question-header { flex-direction: column; gap: 1rem; text-align: center; }
            .options-container { grid-template-columns: 1fr; }
        }

        /* --- Loading Animation --- */
        .loading { display: inline-block; width: 20px; height: 20px; border: 3px solid rgba(255, 255, 255, 0.3); border-radius: 50%; border-top-color: var(--white); animation: spin 1s ease-in-out infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
    </style>
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar">
        <div class="navbar-container">
            <a href="#" class="navbar-brand">
                <i class="fas fa-graduation-cap"></i>
                دانشدان
            </a>
            <div class="navbar-nav">
                <a href="#" class="nav-link">خانه</a>
                <a href="#" class="nav-link">آزمون‌ها</a>
                <a href="#" class="nav-link">نتیجه‌ها</a>
                <div class="user-menu">
                    <button class="user-button">
                        <i class="fas fa-user"></i>
                        <?php echo $user_fullname; ?>
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <!-- Quiz Container -->
    <div class="quiz-container">
        <!-- Quiz Header -->
        <div class="quiz-header">
            <h1 class="quiz-title">آزمون آنلاین فصل دوم ریاضی نهم</h1>
            <p class="quiz-subtitle">اعداد حقیقی - ویژه امتحان نهایی</p>
            <div class="quiz-info">
                <div class="info-item">
                    <i class="fas fa-clock"></i>
                    <span>زمان: 45 دقیقه</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-question-circle"></i>
                    <span>تعداد سوالات: 20</span>
                </div>
                <div class="info-item">
                    <i class="fas fa-star"></i>
                    <span>امتیاز: 100</span>
                </div>
            </div>
        </div>

        <!-- Timer -->
        <div class="timer-container">
            <div class="timer" id="timer">
                <i class="fas fa-clock"></i>
                <span id="time-display">45:00</span>
            </div>
            <div class="progress-container">
                <div class="progress-bar">
                    <div class="progress-fill" id="progress-fill" style="width: 100%"></div>
                </div>
            </div>
        </div>

        <!-- Question Container -->
        <div class="question-container" id="question-container">
            <div class="question-header">
                <div class="question-number">سوال 1 از 20</div>
                <div class="question-type">چند گزینه‌ای</div>
            </div>
            <div class="question-text">
                کدام عدد حقیقی است؟
            </div>
            <div class="options-container">
                <label class="option" onclick="selectOption(this)">
                    <input type="radio" name="q1" value="a">
                    <div class="option-letter">الف</div>
                    <div class="option-label">$\sqrt{2}$</div>
                </label>
                <label class="option" onclick="selectOption(this)">
                    <input type="radio" name="q1" value="b">
                    <div class="option-letter">ب</div>
                    <div class="option-label">$\pi$</div>
                </label>
                <label class="option" onclick="selectOption(this)">
                    <input type="radio" name="q1" value="c">
                    <div class="option-letter">ج</div>
                    <div class="option-label">$-\frac{3}{4}$</div>
                </label>
                <label class="option" onclick="selectOption(this)">
                    <input type="radio" name="q1" value="d">
                    <div class="option-letter">د</div>
                    <div class="option-label">همه موارد</div>
                </label>
            </div>
        </div>

        <!-- Navigation -->
        <div class="navigation-container">
            <div class="nav-buttons">
                <button class="nav-btn secondary" id="prev-btn" onclick="previousQuestion()" disabled>
                    <i class="fas fa-arrow-right"></i>
                    سوال قبلی
                </button>
                <button class="nav-btn" id="next-btn" onclick="nextQuestion()">
                    سوال بعدی
                    <i class="fas fa-arrow-left"></i>
                </button>
                <button class="nav-btn submit-btn" id="submit-btn" onclick="submitQuiz()" style="display: none;">
                    <i class="fas fa-check"></i>
                    پایان آزمون
                </button>
            </div>
        </div>
    </div>

    <!-- Submit Confirmation Modal -->
    <div class="modal" id="submit-modal">
        <div class="modal-content">
            <h3 class="modal-title">تأیید پایان آزمون</h3>
            <p class="modal-text">آیا مطمئن هستید که می‌خواهید آزمون را پایان دهید؟</p>
            <div class="modal-buttons">
                <button class="modal-btn secondary" onclick="closeModal()">انصراف</button>
                <button class="modal-btn primary" onclick="confirmSubmit()">تأیید</button>
            </div>
        </div>
    </div>

    <!-- JavaScript -->
    <script>
        // Quiz state
        let currentQuestion = 1;
        let totalQuestions = 20;
        let timeLeft = 45 * 60; // 45 minutes in seconds
        let timer;
        let answers = {};

        // Initialize quiz
        document.addEventListener('DOMContentLoaded', function() {
            startTimer();
            updateProgress();
        });

        // Timer functionality
        function startTimer() {
            timer = setInterval(function() {
                timeLeft--;
                updateTimerDisplay();
                updateProgress();
                
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    submitQuiz();
                }
            }, 1000);
        }

        function updateTimerDisplay() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            document.getElementById('time-display').textContent = timeString;
            
            // Update timer color based on time left
            const timerElement = document.getElementById('timer');
            if (timeLeft <= 300) { // 5 minutes
                timerElement.className = 'timer danger';
            } else if (timeLeft <= 900) { // 15 minutes
                timerElement.className = 'timer warning';
            }
        }

        function updateProgress() {
            const progress = (timeLeft / (45 * 60)) * 100;
            document.getElementById('progress-fill').style.width = progress + '%';
        }

        // Question navigation
        function selectOption(optionElement) {
            // Remove previous selection
            const options = optionElement.parentElement.querySelectorAll('.option');
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Select current option
            optionElement.classList.add('selected');
            
            // Save answer
            const questionName = optionElement.querySelector('input').name;
            const answerValue = optionElement.querySelector('input').value;
            answers[questionName] = answerValue;
        }

        function nextQuestion() {
            if (currentQuestion < totalQuestions) {
                currentQuestion++;
                loadQuestion(currentQuestion);
                updateNavigationButtons();
            }
        }

        function previousQuestion() {
            if (currentQuestion > 1) {
                currentQuestion--;
                loadQuestion(currentQuestion);
                updateNavigationButtons();
            }
        }

        function loadQuestion(questionNumber) {
            // Update question number display
            document.querySelector('.question-number').textContent = `سوال ${questionNumber} از ${totalQuestions}`;
            
            // Load question content (this would be replaced with actual question data)
            // For now, we'll just update the question text
            document.querySelector('.question-text').textContent = `سوال ${questionNumber}: کدام عدد حقیقی است؟`;
            
            // Clear previous selections
            const options = document.querySelectorAll('.option');
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Restore saved answer if exists
            const savedAnswer = answers[`q${questionNumber}`];
            if (savedAnswer) {
                const selectedOption = document.querySelector(`input[name="q${questionNumber}"][value="${savedAnswer}"]`);
                if (selectedOption) {
                    selectedOption.closest('.option').classList.add('selected');
                }
            }
        }

        function updateNavigationButtons() {
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const submitBtn = document.getElementById('submit-btn');
            
            prevBtn.disabled = currentQuestion === 1;
            
            if (currentQuestion === totalQuestions) {
                nextBtn.style.display = 'none';
                submitBtn.style.display = 'block';
            } else {
                nextBtn.style.display = 'block';
                submitBtn.style.display = 'none';
            }
        }

        // Submit functionality
        function submitQuiz() {
            document.getElementById('submit-modal').style.display = 'block';
        }

        function closeModal() {
            document.getElementById('submit-modal').style.display = 'none';
        }

        function confirmSubmit() {
            // Here you would typically send the answers to the server
            console.log('Quiz submitted with answers:', answers);
            
            // Show success message or redirect
            alert('آزمون با موفقیت ارسال شد!');
            
            // Redirect to results page or close modal
            closeModal();
        }

        // Prevent accidental navigation
        window.addEventListener('beforeunload', function(e) {
            if (Object.keys(answers).length > 0) {
                e.preventDefault();
                e.returnValue = '';
            }
        });
    </script>
</body>
</html>