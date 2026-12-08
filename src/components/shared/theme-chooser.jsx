import { THEME_TYPE } from '../../constants/theme';
import { useThemeChooser } from '../../contexts/theme-chooser';

export const ThemeChooser = () => {
  const { theme } = useThemeChooser();
  return <span>{theme === THEME_TYPE.dark ? 'Light' : 'Dark'}</span>;
};
