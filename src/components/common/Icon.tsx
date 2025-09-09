/* eslint-disable */
import React from 'react';
import { Text, TextStyle, StyleProp } from 'react-native';
import { colors } from '../../stylesheet/styles';

// Resolve vector-icon family by type string without dynamic require variables
function getVectorIconComponent(type: string) {
  const t = type.toLowerCase();
  try {
    switch (t) {
      case 'materialicons':
        return require('react-native-vector-icons/MaterialIcons').default;
      case 'materialcommunityicons':
        return require('react-native-vector-icons/MaterialCommunityIcons')
          .default;
      case 'entypo':
        return require('react-native-vector-icons/Entypo').default;
      case 'antdesign':
        return require('react-native-vector-icons/AntDesign').default;
      case 'evilicons':
        return require('react-native-vector-icons/EvilIcons').default;
      case 'fontawesome':
        return require('react-native-vector-icons/FontAwesome').default;
      case 'fontawesome5':
        return require('react-native-vector-icons/FontAwesome5').default;
      case 'foundation':
        return require('react-native-vector-icons/Foundation').default;
      case 'ionicons':
        return require('react-native-vector-icons/Ionicons').default;
      case 'octicons':
        return require('react-native-vector-icons/Octicons').default;
      case 'feather':
        return require('react-native-vector-icons/Feather').default;
      case 'zocial':
        return require('react-native-vector-icons/Zocial').default;
      case 'fontisto':
        return require('react-native-vector-icons/Fontisto').default;
      case 'simplelineicons':
        return require('react-native-vector-icons/SimpleLineIcons').default;
      default:
        return null;
    }
  } catch {
    return null;
  }
}

// Lucide icons (components exported by PascalCase names) with cached accessor
let __LucideCache: any | null | undefined;
function getLucide() {
  if (__LucideCache !== undefined) return __LucideCache;
  try {
    __LucideCache = require('lucide-react-native');
  } catch {
    __LucideCache = null;
  }
  return __LucideCache;
}
const toPascal = (s: string) =>
  String(s)
    .trim()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+(.)/g, (_: any, c: string) => c.toUpperCase())
    .replace(/^(.)/, (_: any, c: string) => c.toUpperCase());

function fallbackGlyph(name: string) {
  const n = String(name).toLowerCase();
  if (n.includes('location') || n.includes('map')) return '📍';
  if (n.includes('business') || n.includes('building')) return '🏢';
  if (n.includes('person') || n.includes('user')) return '👤';
  if (n.includes('mail') || n.includes('email')) return '✉️';
  if (n.includes('lock')) return '🔒';
  if (n.includes('call') || n.includes('phone')) return '📞';
  if (n.includes('globe')) return '🌐';
  return '•';
}

// Public API requested
export function GetIcon(
  nameType: string,
  color?: string,
  size: number = 24,
  style: StyleProp<TextStyle> = {},
) {
  const parts = String(nameType || '').split('|');
  if (parts.length < 2) {
    console.error(
      'GetIcon: pass "name|type" e.g. "mail|Ionicons" or "map-pin|Lucide"',
    );
    return (
      <Text style={[{ fontSize: size, color: color ?? colors.secondaryTextColor }, style]}>
        •
      </Text>
    );
  }
  const name = parts[0];
  const type = parts[1];

  // Lucide
  if (type.toLowerCase() === 'lucide') {
    const compName = toPascal(name);
    const L = getLucide();

    const Cmp = L ? L[compName] : null;
    if (Cmp)
      return (
        <Cmp color={color ?? colors.secondaryTextColor} size={size} style={style as any} />
      );
  }

  // Vector-icons
  const Fam = getVectorIconComponent(type);
  if (Fam)
    return (
      <Fam
        name={name}
        color={color ?? colors.secondaryTextColor}
        size={size}
        style={style}
      />
    );

  // Fallback
  return (
    <Text
      style={[{ fontSize: size, color: color ?? colors.secondaryTextColor }, style]}
      accessibilityLabel={name}
    >
      {fallbackGlyph(name)}
    </Text>
  );
}

// Backwards-compatible default component for existing usages in the app
type IconProps = {
  name: string;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
  library?: 'auto' | 'lucide' | 'ionicons';
};

export default function Icon({
  name,
  size = 18,
  color = colors.secondaryTextColor,
  style,
  library = 'auto',
}: IconProps) {
  if (library === 'lucide')
    return GetIcon(`${name}|Lucide`, color, size, style);
  if (library === 'ionicons')
    return GetIcon(`${name}|Ionicons`, color, size, style);
  // auto preference: Lucide if available, else Ionicons
  if (getLucide()) return GetIcon(`${name}|Lucide`, color, size, style);
  return GetIcon(`${name}|Ionicons`, color, size, style);
}
