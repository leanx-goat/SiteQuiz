document.addEventListener('DOMContentLoaded', function () {
    // ===== BURGER MENU =====
    const burgerBtn = document.getElementById('burgerBtn');
    const mainNav = document.getElementById('mainNav');

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener('click', function () {
            const isOpen = mainNav.classList.toggle('header__nav--open');
            burgerBtn.classList.toggle('header__burger--open');
            burgerBtn.setAttribute('aria-expanded', isOpen);
        });

        // Закрытие меню при клике на ссылку
        mainNav.querySelectorAll('.header__link').forEach(function (link) {
            link.addEventListener('click', function () {
                mainNav.classList.remove('header__nav--open');
                burgerBtn.classList.remove('header__burger--open');
                burgerBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ===== REGISTRATION FORM VALIDATION =====
    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        const regName = document.getElementById('regName');
        const regEmail = document.getElementById('regEmail');
        const regPassword = document.getElementById('regPassword');
        const regConfirm = document.getElementById('regConfirm');
        const regAgreement = document.getElementById('regAgreement');

        const nameError = document.getElementById('regNameError');
        const emailError = document.getElementById('regEmailError');
        const passwordError = document.getElementById('regPasswordError');
        const confirmError = document.getElementById('regConfirmError');
        const agreementError = document.getElementById('regAgreementError');

        function showError(input, errorEl) {
            input.classList.add('form-group__input--error');
            errorEl.classList.add('form-group__error--visible');
        }

        function clearError(input, errorEl) {
            input.classList.remove('form-group__input--error');
            errorEl.classList.remove('form-group__error--visible');
        }

        function validateName() {
            if (regName.value.trim().length < 2) {
                showError(regName, nameError);
                return false;
            }
            clearError(regName, nameError);
            return true;
        }

        function validateEmail() {
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(regEmail.value.trim())) {
                showError(regEmail, emailError);
                return false;
            }
            clearError(regEmail, emailError);
            return true;
        }

        function validatePassword() {
            if (regPassword.value.length < 6) {
                showError(regPassword, passwordError);
                return false;
            }
            clearError(regPassword, passwordError);
            return true;
        }

        function validateConfirm() {
            if (regConfirm.value !== regPassword.value || regConfirm.value === '') {
                showError(regConfirm, confirmError);
                return false;
            }
            clearError(regConfirm, confirmError);
            return true;
        }

        function validateAgreement() {
            if (!regAgreement.checked) {
                agreementError.classList.add('form-group__error--visible');
                return false;
            }
            agreementError.classList.remove('form-group__error--visible');
            return true;
        }

        regName.addEventListener('input', validateName);
        regEmail.addEventListener('input', validateEmail);
        regPassword.addEventListener('input', function () {
            validatePassword();
            if (regConfirm.value !== '') validateConfirm();
        });
        regConfirm.addEventListener('input', validateConfirm);
        regAgreement.addEventListener('change', validateAgreement);

        regForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var isNameValid = validateName();
            var isEmailValid = validateEmail();
            var isPasswordValid = validatePassword();
            var isConfirmValid = validateConfirm();
            var isAgreementValid = validateAgreement();

            if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid && isAgreementValid) {
                // Сохраняем данные в localStorage для демонстрации
                var userData = {
                    name: regName.value.trim(),
                    email: regEmail.value.trim(),
                    registeredAt: new Date().toISOString()
                };
                localStorage.setItem('brainup_user', JSON.stringify(userData));
                alert('Регистрация успешна! Сейчас вы будете перенаправлены в личный кабинет.');
                window.location.href = 'account.html';
            }
        });
    }

    // ===== ACCOUNT PAGE TABS =====
    var accountTabs = document.querySelectorAll('.account__tab');
    var accountPanels = document.querySelectorAll('.account__panel');

    accountTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            var target = this.getAttribute('data-tab');
            accountTabs.forEach(function (t) { t.classList.remove('account__tab--active'); });
            this.classList.add('account__tab--active');
            accountPanels.forEach(function (panel) {
                panel.classList.remove('account__panel--active');
                if (panel.id === 'panel' + target.charAt(0).toUpperCase() + target.slice(1)) {
                    panel.classList.add('account__panel--active');
                }
            });
        });
    });

    // ===== ACCOUNT: LOAD USER DATA & LOGOUT =====
    var storedUser = localStorage.getItem('brainup_user');
    if (storedUser) {
        var user = JSON.parse(storedUser);
        var greeting = document.getElementById('accountGreeting');
        var emailEl = document.querySelector('.account__email');
        var avatar = document.getElementById('accountAvatar');
        if (greeting) greeting.textContent = 'Привет, ' + user.name + '!';
        if (emailEl) emailEl.textContent = user.email;
        if (avatar) avatar.textContent = user.name.charAt(0).toUpperCase();
        var profileName = document.getElementById('profileName');
        var profileEmail = document.getElementById('profileEmail');
        if (profileName) profileName.value = user.name;
        if (profileEmail) profileEmail.value = user.email;
    }

    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function () {
            localStorage.removeItem('brainup_user');
            alert('Вы вышли из аккаунта.');
            window.location.href = 'index.html';
        });
    }

    // ===== QUIZ FILTER =====
    var filterTags = document.querySelectorAll('.filter-tag');
    var quizCards = document.querySelectorAll('.quiz-card');

    filterTags.forEach(function (tag) {
        tag.addEventListener('click', function () {
            filterTags.forEach(function (t) { t.classList.remove('filter-tag--active'); });
            this.classList.add('filter-tag--active');
            var filter = this.getAttribute('data-filter');
            quizCards.forEach(function (card) {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ===== QUIZ MODAL =====
    var quizModal = document.getElementById('quizModal');
    var modalClose = document.getElementById('modalClose');
    var quizContent = document.getElementById('quizContent');

    // База вопросов
    var quizQuestions = {
        cinema: {
            title: 'Мировое кино',
            questions: [
                { text: 'Кто снял фильм "Криминальное чтиво"?', options: ['Квентин Тарантино', 'Мартин Скорсезе', 'Стэнли Кубрик', 'Дэвид Финчер'], correct: 0 },
                { text: 'Какой фильм получил "Оскар" за лучший фильм в 2020 году?', options: ['1917', 'Паразиты', 'Джокер', 'Однажды в Голливуде'], correct: 1 },
                { text: 'В каком году вышел первый фильм о Гарри Поттере?', options: ['1999', '2000', '2001', '2002'], correct: 2 }
            ]
        },
        history: {
            title: 'История России',
            questions: [
                { text: 'В каком году было отменено крепостное право в России?', options: ['1855', '1861', '1865', '1870'], correct: 1 },
                { text: 'Кто был первым императором России?', options: ['Иван Грозный', 'Пётр I', 'Александр I', 'Николай I'], correct: 1 },
                { text: 'Как назывался первый русский свод законов?', options: ['Судебник', 'Русская Правда', 'Соборное уложение', 'Стоглав'], correct: 1 }
            ]
        },
        music: {
            title: 'Музыка 2000-х',
            questions: [
                { text: 'Какая группа исполнила хит "Bring Me To Life"?', options: ['Linkin Park', 'Evanescence', 'Nightwish', 'Within Temptation'], correct: 1 },
                { text: 'Какой альбом стал самым продаваемым в 2000-х?', options: ['The Eminem Show', 'Back to Black', 'Hybrid Theory', '1 (The Beatles)'], correct: 3 },
                { text: 'Кто исполнил песню "Crazy in Love"?', options: ['Rihanna', 'Beyonce', 'Alicia Keys', 'Jennifer Lopez'], correct: 1 }
            ]
        },
        science: {
            title: 'Занимательная физика',
            questions: [
                { text: 'Какая единица измерения силы тока?', options: ['Вольт', 'Ампер', 'Ом', 'Ватт'], correct: 1 },
                { text: 'Кто открыл закон всемирного тяготения?', options: ['Галилей', 'Ньютон', 'Эйнштейн', 'Кеплер'], correct: 1 },
                { text: 'Скорость света в вакууме составляет примерно...', options: ['300 000 км/с', '150 000 км/с', '500 000 км/с', '1 000 000 км/с'], correct: 0 }
            ]
        },
        sport: {
            title: 'Спортивные рекорды',
            questions: [
                { text: 'Сколько олимпийских колец на флаге МОК?', options: ['3', '4', '5', '6'], correct: 2 },
                { text: 'В каком виде спорта выступал Майкл Фелпс?', options: ['Лёгкая атлетика', 'Плавание', 'Гимнастика', 'Велоспорт'], correct: 1 },
                { text: 'Какая страна принимала Олимпиаду-2008?', options: ['Япония', 'Китай', 'Южная Корея', 'Австралия'], correct: 1 }
            ]
        },
        cinema2: {
            title: 'Сериалы 2010-х',
            questions: [
                { text: 'Сколько сезонов у сериала "Breaking Bad"?', options: ['4', '5', '6', '7'], correct: 1 },
                { text: 'Кто создал сериал "Твин Пикс"?', options: ['Дэвид Линч', 'Винс Гиллиган', 'Мэттью Вайнер', 'Аарон Соркин'], correct: 0 },
                { text: 'В каком городе происходит действие "Игры престолов"?', options: ['Вестерос (вымышленный)', 'Лондон', 'Нью-Йорк', 'Рим'], correct: 0 }
            ]
        }
    };

    var currentQuiz = null;
    var currentQuestionIndex = 0;
    var score = 0;
    var selectedOption = null;

    function openQuizModal(quizId) {
        currentQuiz = quizQuestions[quizId];
        currentQuestionIndex = 0;
        score = 0;
        selectedOption = null;
        renderQuestion();
        quizModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeQuizModal() {
        quizModal.classList.add('hidden');
        document.body.style.overflow = '';
        currentQuiz = null;
    }

    function renderQuestion() {
        if (!currentQuiz) return;
        var q = currentQuiz.questions[currentQuestionIndex];
        var html = '<h3 class="modal__question">' + (currentQuestionIndex + 1) + '. ' + q.text + '</h3>';
        html += '<div class="modal__options">';
        q.options.forEach(function (opt, i) {
            html += '<button class="modal__option" data-index="' + i + '">' + opt + '</button>';
        });
        html += '</div>';
        html += '<button class="modal__next" id="modalNextBtn">';
        html += currentQuestionIndex < currentQuiz.questions.length - 1 ? 'Далее' : 'Завершить';
        html += '</button>';
        quizContent.innerHTML = html;
        selectedOption = null;

        // Обработчики выбора варианта
        quizContent.querySelectorAll('.modal__option').forEach(function (btn) {
            btn.addEventListener('click', function () {
                quizContent.querySelectorAll('.modal__option').forEach(function (b) {
                    b.classList.remove('modal__option--selected');
                });
                this.classList.add('modal__option--selected');
                selectedOption = parseInt(this.getAttribute('data-index'));
            });
        });

        // Обработчик кнопки далее/завершить
        document.getElementById('modalNextBtn').addEventListener('click', function () {
            if (selectedOption === null) {
                alert('Пожалуйста, выберите вариант ответа.');
                return;
            }
            if (selectedOption === q.correct) {
                score++;
            }
            if (currentQuestionIndex < currentQuiz.questions.length - 1) {
                currentQuestionIndex++;
                renderQuestion();
            } else {
                showResult();
            }
        });
    }

    function showResult() {
        var total = currentQuiz.questions.length;
        var percent = Math.round((score / total) * 100);
        var html = '<div class="modal__result">';
        html += '<p style="font-size: 1.1rem; margin-bottom: 8px;">Викторина завершена!</p>';
        html += '<div class="modal__result-score">' + score + ' / ' + total + '</div>';
        html += '<p style="color: var(--color-text-muted); margin-bottom: 20px;">Вы набрали ' + percent + '% правильных ответов</p>';
        html += '<button class="modal__next" id="modalCloseResult">Закрыть</button>';
        html += '</div>';
        quizContent.innerHTML = html;
        document.getElementById('modalCloseResult').addEventListener('click', closeQuizModal);
    }

    // Открытие квиза по кнопкам "Пройти"
    document.querySelectorAll('.quiz-card__btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var quizId = this.getAttribute('data-quiz');
            if (quizId && quizQuestions[quizId]) {
                openQuizModal(quizId);
            }
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeQuizModal);
    }

    if (quizModal) {
        quizModal.addEventListener('click', function (e) {
            if (e.target === quizModal) {
                closeQuizModal();
            }
        });
    }

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});