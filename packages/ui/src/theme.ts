export type ThemeMode = 'light' | 'dark' | 'system'

export type ResolvedTheme = 'light' | 'dark'

export const createThemeManager = (options: {
  storageKey?: string,
  target?: HTMLElement
}) => {
  // 本地存储使用的key
  const storageKey = options.storageKey ? options.storageKey : 'theme-mode'
  // 应用深色模式的目标元素
  const target = options.target ? options.target : document.documentElement
  // 支持的模式
  const supportTheme: ThemeMode[] = ['light', 'dark', 'system']
  // 系统是否偏好深色模式
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

  const resolve = (theme: ThemeMode): ResolvedTheme => {
    const systemTheme: ResolvedTheme = mediaQuery.matches ? 'dark' : 'light'
    return theme === 'system' ? systemTheme : theme
  }

  // 应用主题 实际只应用深色跟浅色
  const applyTheme = (mode: ThemeMode) => {
    const theme = resolve(mode)
    target.dataset.theme = theme
    target.style.colorScheme = theme
  }

  // 设置主题
  const setMode = (mode: ThemeMode): ThemeMode => {
    applyTheme(mode)
    localStorage.setItem(storageKey, mode)
    return mode
  }

  // 获取主题
  const getMode = (): ThemeMode => {
    const theme = localStorage.getItem(storageKey) || 'system'
    return supportTheme.includes((theme as ThemeMode)) ? (theme as ThemeMode) : 'system'
  }

  // 订阅系统深色模式更改
  const subscribeSystemThemeChange = (callback: (theme: ResolvedTheme) => void) => {

    const handle = (event: MediaQueryListEvent) => {
      callback(event.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handle)

    return () => mediaQuery.removeEventListener('change', handle)

  }


  return  {
    target,
    resolve,
    getMode,
    setMode,
    applyTheme,
    subscribeSystemThemeChange
  }
}