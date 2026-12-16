
const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');

const formState = {
    email: "",
    message: ""
};

// 1. Відновлюємо стан форми після завантаження сторінки
const saveData = localStorage.getItem(STORAGE_KEY); 

if (saveData) {
    const parsedData = JSON.parse(saveData);
    formState.email = parsedData.email ?? '';
    formState.message = parsedData.message ?? '';

    form.elements.email.value = formState.email;
    form.elements.message.value = formState.message;
}

// 2. Зберігаємо дані форми в localStorage при кожному введенні (делегування)
form.addEventListener('input', event => {
    const { name, value } = event.target;
    if (!name) return;

    formState[name] = value.trim();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));

});

// 3. Обробляємо відправлення форми
form.addEventListener('submit', event => {
    event.preventDefault();

    if (!formState.email || !formState.message) {
        alert('Fill please all fields');
        return;
    }

    console.log({ ...formState });
    
    localStorage.removeItem(STORAGE_KEY);
    form.reset();
    formState.email = '';
    formState.message = '';
    
});


