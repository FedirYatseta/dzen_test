export const messages = {
  ru: {
    loading: 'Загрузка',
    nav: {
      label: 'Основная навигация',
      dashboard: 'СВОДКА',
      orders: 'ПРИХОДЫ',
      products: 'ПРОДУКТЫ',
    },
    dashboard: { title: 'Сводка', map: 'Карта приходов', graph: 'Связи приходов и продуктов' },
    cities: { kyiv: 'Киев', lviv: 'Львов', odesa: 'Одесса' },
    locale: { label: 'Язык' },
    auth: {
      title: 'Вход',
      hint: 'Демо-доступ: admin@inventory.test / inventory',
      username: 'Email',
      email: 'Введите корректный email',
      password: 'Пароль',
      showPassword: 'Показать пароль',
      hidePassword: 'Скрыть пароль',
      submit: 'Войти',
      required: 'Заполните логин и пароль',
      error: 'Неверный логин или пароль',
      logout: 'Выйти',
    },
    sessions: { label: 'Активные сессии' },
    orders: {
      title: 'Приходы',
      chart: 'Суммы приходов',
      add: 'Добавить приход',
      list: 'Список приходов',
      open: 'Открыть приход: {title}',
      delete: 'Удалить приход',
      details: 'Товары в приходе {title}',
      close: 'Закрыть список товаров',
      empty: 'В этом приходе пока нет товаров.',
      product: { one: 'Продукт', few: 'Продукта', many: 'Продуктов' },
      deleteProduct: 'Удалить товар',
      confirm: 'Вы уверены, что хотите удалить этот приход?',
      cancel: 'Отменить',
      remove: 'Удалить',
      closeDialog: 'Закрыть',
    },
    products: {
      title: 'Продукты',
      list: 'Список продуктов',
      type: 'Тип',
      all: 'Все',
      delete: 'Удалить продукт',
      from: 'с',
      to: 'по',
      order: 'Приход / {id}',
      free: 'свободен',
      repair: 'В ремонте',
      freeLabel: 'Свободен',
      new: 'новый',
      used: 'Б/У',
    },
    types: {
      Monitors: 'Мониторы',
      Laptops: 'Ноутбуки',
    },
  },
  uk: {
    loading: 'Завантаження',
    nav: {
      label: 'Основна навігація',
      dashboard: 'ЗВЕДЕННЯ',
      orders: 'ПРИХОДИ',
      products: 'ПРОДУКТИ',
    },
    dashboard: { title: 'Зведення', map: 'Карта приходів', graph: 'Зв’язки приходів і продуктів' },
    cities: { kyiv: 'Київ', lviv: 'Львів', odesa: 'Одеса' },
    locale: { label: 'Мова' },
    auth: {
      title: 'Вхід',
      hint: 'Демо-доступ: admin@inventory.test / inventory',
      username: 'Email',
      email: 'Введіть коректний email',
      password: 'Пароль',
      showPassword: 'Показати пароль',
      hidePassword: 'Сховати пароль',
      submit: 'Увійти',
      required: 'Заповніть логін і пароль',
      error: 'Невірний логін або пароль',
      logout: 'Вийти',
    },
    sessions: { label: 'Активні сесії' },
    orders: {
      title: 'Приходи',
      chart: 'Суми приходів',
      add: 'Додати прихід',
      list: 'Список приходів',
      open: 'Відкрити прихід: {title}',
      delete: 'Видалити прихід',
      details: 'Товари в приході {title}',
      close: 'Закрити список товарів',
      empty: 'У цьому приході поки немає товарів.',
      product: { one: 'Продукт', few: 'Продукти', many: 'Продуктів' },
      deleteProduct: 'Видалити товар',
      confirm: 'Ви впевнені, що хочете видалити цей прихід?',
      cancel: 'Скасувати',
      remove: 'Видалити',
      closeDialog: 'Закрити',
    },
    products: {
      title: 'Продукти',
      list: 'Список продуктів',
      type: 'Тип',
      all: 'Усі',
      delete: 'Видалити продукт',
      from: 'з',
      to: 'до',
      order: 'Прихід / {id}',
      free: 'вільний',
      repair: 'У ремонті',
      freeLabel: 'Вільний',
      new: 'новий',
      used: 'Вживаний',
    },
    types: {
      Monitors: 'Монітори',
      Laptops: 'Ноутбуки',
    },
  },
  en: {
    loading: 'Loading',
    nav: {
      label: 'Main navigation',
      dashboard: 'DASHBOARD',
      orders: 'ORDERS',
      products: 'PRODUCTS',
    },
    dashboard: { title: 'Dashboard', map: 'Order map', graph: 'Order and product links' },
    cities: { kyiv: 'Kyiv', lviv: 'Lviv', odesa: 'Odesa' },
    locale: { label: 'Language' },
    auth: {
      title: 'Sign in',
      hint: 'Demo access: admin@inventory.test / inventory',
      username: 'Email',
      email: 'Enter a valid email',
      password: 'Password',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      submit: 'Sign in',
      required: 'Enter a username and password',
      error: 'Wrong username or password',
      logout: 'Sign out',
    },
    sessions: { label: 'Active sessions' },
    orders: {
      title: 'Orders',
      chart: 'Order totals',
      add: 'Add order',
      list: 'Order list',
      open: 'Open order: {title}',
      delete: 'Delete order',
      details: 'Products in order {title}',
      close: 'Close product list',
      empty: 'This order has no products yet.',
      product: { one: 'Product', few: 'Products', many: 'Products' },
      deleteProduct: 'Delete product',
      confirm: 'Are you sure you want to delete this order?',
      cancel: 'Cancel',
      remove: 'Delete',
      closeDialog: 'Close',
    },
    products: {
      title: 'Products',
      list: 'Product list',
      type: 'Type',
      all: 'All',
      delete: 'Delete product',
      from: 'from',
      to: 'to',
      order: 'Order / {id}',
      free: 'free',
      repair: 'In repair',
      freeLabel: 'Free',
      new: 'new',
      used: 'Used',
    },
    types: {
      Monitors: 'Monitors',
      Laptops: 'Laptops',
    },
  },
}

const readPath = (tree: unknown, key: string): unknown =>
  key.split('.').reduce<unknown>((node, part) => {
    if (node && typeof node === 'object' && part in node) {
      return (node as Record<string, unknown>)[part]
    }
    return undefined
  }, tree)

export const translate = (
  locale: string,
  key: string,
  vars: Record<string, string | number> = {},
) => {
  const template = readPath(messages[locale as keyof typeof messages], key)
    ?? readPath(messages.ru, key)
  if (typeof template !== 'string') return key
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ''))
}

export const typeLabel = (locale: string, type: string) => {
  const label = readPath(messages[locale as keyof typeof messages], `types.${type}`)
    ?? readPath(messages.ru, `types.${type}`)
  return typeof label === 'string' ? label : type
}

const pluralForm = (count: number) => {
  const value = Math.abs(count) % 100
  const last = value % 10
  if (value > 10 && value < 20) return 'many'
  if (last === 1) return 'one'
  if (last >= 2 && last <= 4) return 'few'
  return 'many'
}

export const productCountWord = (count: number, locale: string) =>
  translate(locale, `orders.product.${pluralForm(count)}`)
