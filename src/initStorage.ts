const SESSION_KEY = 'forms-spa-session';
const PERSIST_KEYS = ['personal-data-form', 'address-form', 'loan-params-form'];

/**
 * При новой вкладке (sessionStorage пуст) очищаем localStorage форм.
 * sessionStorage очищается при закрытии вкладки, поэтому новая вкладка = новый сеанс = чистые поля.
 * При перезагрузке страницы sessionStorage сохраняется → данные не трогаем.
 */
export function initFormStorage(): void {
    if (!sessionStorage.getItem(SESSION_KEY)) {
        PERSIST_KEYS.forEach((key) => localStorage.removeItem(key));
        sessionStorage.setItem(SESSION_KEY, '1');
    }
}
