**Component-based architecture (React)**

Інтерфейс розбитий на дрібні компоненти (Layout, TodoItem, AddTodoForm і тд).


State management через Zustand


Routing через React Router


Custom Hooks для бізнес-логіки


Централізована тема через ThemeProviderRoot

Тема винесена в окремий компонент ThemeProviderRoot, який:

читає mode зі useThemeStore

підключає MUI ThemeProvider

підключає CssBaseline

вибирає готову тему (light/dark) без повторного створення на ререндері


Орієнтація на масштабування

Структура легко розширюється:

нова сторінка → додається в pages/ + один <Route/>

**Вибір компонентної бібліотеки**

Для UI була обрана Material UI, у ній уже присутні готові стилізовані компоненти (AppBar, Button, Switch, List, Checkbox), вбудована підтримка тем

**Проблеми та їх вирішення**

Проблема:
Повторне створення теми при кожному ререндері
createTheme() викликався на кожному ререндері.

Рішення:
Теми (lightTheme, darkTheme) створені один раз і вибираються по mode.

Зайві ререндери компонентів

Проблема:
Форма додавання задач перерендерювалась без потреби.

Рішення:
Компонент AddTodoForm обгорнуто в React.memo.