import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

// Share the original CSS palette with tailwindcss-primeui's primary and surface utilities.
function palette(name: 'primary' | 'surface') {
    const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
    if (name === 'surface') shades.unshift(0);
    return Object.fromEntries(shades.map(shade => [shade, `rgb(var(--${name}-${shade}))`]));
}

const colors = {
    surface: palette('surface'),
    primary: {
        color: 'rgb(var(--primary))',
        contrastColor: 'rgb(var(--primary-inverse))',
        hoverColor: 'rgb(var(--primary-hover))',
        activeColor: 'rgb(var(--primary-active-color))',
    },
    highlight: {
        background: 'rgb(var(--primary) / var(--primary-highlight-opacity))',
        focusBackground: 'rgb(var(--primary) / var(--primary-highlight-hover-opacity))',
        color: 'rgb(var(--primary-highlight-inverse))',
        focusColor: 'rgb(var(--primary-highlight-inverse))',
    },
};

const primaryDropdown = {
    background: '{primary.color}',
    hoverBackground: '{primary.hover.color}',
    activeBackground: '{primary.active.color}',
    color: '{primary.contrast.color}',
    hoverColor: '{primary.contrast.color}',
    activeColor: '{primary.contrast.color}',
};

function buttonColors(dark: boolean) {
    const info = dark ? '{blue.400}' : '{blue.500}';
    const hover = dark ? '{blue.300}' : '{blue.600}';
    const contrast = dark ? '{surface.900}' : '{surface.0}';
    const outlined = (color: string) => ({ color, borderColor: color });
    return {
        root: {
            info: {
                background: info, hoverBackground: hover, activeBackground: hover,
                borderColor: info, hoverBorderColor: hover, activeBorderColor: hover,
                color: contrast, hoverColor: contrast, activeColor: contrast,
                focusRing: { color: info },
            },
        },
        outlined: {
            info: outlined(info),
            success: outlined(dark ? '{green.400}' : '{green.500}'),
            danger: outlined(dark ? '{red.400}' : '{red.500}'),
            secondary: outlined(dark ? '{surface.300}' : '{surface.500}'),
        },
    };
}

export default definePreset(Aura, {
    semantic: {
        primary: palette('primary'),
        overlay: { modal: { padding: '1.5rem', borderRadius: '0.5rem' } },
        colorScheme: {
            light: {
                ...colors,
                formField: { color: '{surface.800}', placeholderColor: '{surface.400}', shadow: 'none' },
            },
            dark: {
                ...colors,
                formField: { color: 'rgb(255 255 255 / 80%)', background: '{surface.950}', shadow: 'none' },
            },
        },
    },
    components: {
        button: {
            root: {
                paddingX: '1rem',
                sm: { paddingX: '0.75rem', paddingY: '0.375rem' },
                lg: { fontSize: '1.25rem', paddingX: '1rem', paddingY: '0.75rem' },
            },
            colorScheme: { light: buttonColors(false), dark: buttonColors(true) },
        },
        tag: {
            root: { fontSize: '0.75rem', padding: '0.25rem 0.4rem' },
            colorScheme: {
                light: { info: { color: '{blue.700}', background: '{blue.100}' } },
                dark: {
                    info: { color: '{blue.300}', background: 'color-mix(in srgb, {blue.500} 20%, transparent)' },
                    success: { background: 'color-mix(in srgb, {green.500} 20%, transparent)' },
                },
            },
        },
        autocomplete: {
            dropdown: {
                borderColor: '{primary.color}',
                hoverBorderColor: '{primary.hover.color}',
                activeBorderColor: '{primary.active.color}',
            },
            colorScheme: {
                light: { dropdown: primaryDropdown },
                dark: { dropdown: primaryDropdown },
            },
        },
        select: { dropdown: { width: '3rem' } },
        avatar: {
            root: { borderRadius: '0.5rem' },
            colorScheme: {
                light: { root: { background: '{surface.300}' } },
                dark: { root: { background: '{surface.700}' } },
            },
        },
        divider: { colorScheme: { dark: { content: { background: '{surface.800}' } } } },
        inputgroup: {
            colorScheme: {
                light: { addon: { background: 'transparent', color: '{surface.800}' } },
                dark: { addon: { background: '{surface.900}', color: 'rgb(255 255 255 / 80%)' } },
            },
        },
        tooltip: {
            root: { padding: '0.25rem 0.5rem' },
            colorScheme: { dark: { root: { background: '{surface.900}' } } },
        },
    },
});
