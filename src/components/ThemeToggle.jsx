import { useTheme } from '../context/useTheme';
import { Sun, Moon, Gamepad2 } from 'lucide-react';

export function ThemeToggle() {
  const { theme, cycleTheme } = useTheme();
  const colors = {
    light: '#000',
    dark: '#fff',
    gameboy: 'green'
  };
  const activeColor = colors[theme];

  return (
    <button
      onClick={cycleTheme}
      style={{
        padding: '10px',
        borderRadius: '12px',
        border: '2px solid currentColor',
        color: activeColor,
        cursor: 'pointer',
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: 'bold'
      }}
    >
      {theme === 'light' && <Sun size={20} />}
      {theme === 'dark' && <Moon size={20} />}
      {theme === 'gameboy' && <Gamepad2 size={20} />}
      <span style={{ textTransform: 'uppercase', fontSize: '12px' }}>{theme === 'light' ? "sun" : theme === 'dark' ? "moon" : 'gameboy'}</span>
    </button>
  )
}