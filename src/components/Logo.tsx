import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useTheme } from '@/theme';

import { LOGO_PATHS } from './logoPaths';

// Inter deja la línea base a ~0,96 del cuerpo en una línea de 1,2: el logotipo se coloca igual
// que un texto de ese tamaño, para que no salte respecto a lo que tenga al lado.
const LINE_HEIGHT = 1.2;
const BASELINE = 0.96;

/**
 * Logotipo: "mob€r", con la "e" cambiada por un € verde. Se dibuja con los trazos de Inter que
 * genera `npm run icons`, los mismos que los archivos de docs/marca.
 */
export function Logo({ size = 26 }: { size?: number }) {
  const { colors } = useTheme();
  const scale = size / 100;
  return (
    <View
      accessible
      accessibilityRole="header"
      accessibilityLabel="Mober"
      style={{ height: size * LINE_HEIGHT }}
    >
      <Svg
        width={LOGO_PATHS.width * scale}
        height={LOGO_PATHS.height * scale}
        viewBox={LOGO_PATHS.viewBox}
        style={{ marginTop: size * BASELINE - LOGO_PATHS.top * scale }}
      >
        <Path d={LOGO_PATHS.letters} fill={colors.text} />
        <Path d={LOGO_PATHS.euro} fill={colors.currency} />
      </Svg>
    </View>
  );
}
