import type { Meta, StoryObj } from '@storybook/react-vite';
import { primitives, roleNames, tokens, type ThemeName } from './index.js';

/**
 * Tokens page. Every swatch is painted with the CSS variable (var(--primary) ...) from tokens.css,
 * and labelled with the hex from the same tokens, so a change in primitives.ts shows up here.
 */
function Swatch({ name, theme }: { name: string; theme: ThemeName }) {
  const hex = (tokens.colors[theme] as Record<string, string>)[name];
  return (
    <div data-testid={`swatch-${name}`} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 'var(--radius-md)',
          background: `var(--${name})`,
          border: '1px solid var(--border)'
        }}
      />
      <div>
        <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>--{name}</div>
        <code style={{ fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)' }}>{hex}</code>
      </div>
    </div>
  );
}

function Scale({ name, scale }: { name: string; scale: Record<string, string> }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{name}</div>
      <div style={{ display: 'flex' }}>
        {Object.entries(scale).map(([step, hex]) => (
          <div key={step} title={hex} style={{ width: 64 }}>
            <div style={{ height: 40, background: hex }} />
            <div style={{ fontSize: 11 }}>{step}</div>
            <code style={{ fontSize: 10 }}>{hex}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

function ColorsPage({ theme }: { theme: ThemeName }) {
  return (
    <div>
      <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700 }}>Semantic colours ({theme})</h2>
      <p style={{ color: 'var(--muted-foreground)' }}>
        Use these in apps (bg-primary, text-muted-foreground, ...).
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 16
        }}
      >
        {roleNames.map((role) => (
          <Swatch key={role} name={role} theme={theme} />
        ))}
      </div>
    </div>
  );
}

function SamplePage() {
  return (
    <div style={{ maxWidth: 360, display: 'grid', gap: 12 }}>
      <div
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-md)',
          padding: 16
        }}
      >
        <span
          style={{
            background: 'var(--delivery-eta)',
            color: 'var(--delivery-eta-foreground)',
            borderRadius: 'var(--radius-sm)',
            padding: '2px 8px',
            fontSize: 'var(--text-xs)',
            fontWeight: 700
          }}
        >
          ⏱ 10 MINS
        </span>
        <h3 style={{ margin: '8px 0 0', fontSize: 'var(--text-base)' }}>
          <span style={{ color: 'var(--veg)' }}>▣</span> Fresh Toned Milk · ताज़ा दूध
        </h3>
        <div style={{ color: 'var(--muted-foreground)', fontSize: 'var(--text-sm)' }}>500 ml</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
          <strong style={{ color: 'var(--price)' }}>₹27</strong>
          <span
            style={{
              background: 'var(--discount)',
              color: 'var(--discount-foreground)',
              borderRadius: 'var(--radius-sm)',
              padding: '0 6px',
              fontSize: 'var(--text-xs)'
            }}
          >
            7% OFF
          </span>
          <button
            type='button'
            data-testid='sample-add'
            style={{
              marginLeft: 'auto',
              background: 'var(--primary)',
              color: 'var(--primary-foreground)',
              border: 0,
              borderRadius: 'var(--radius-md)',
              padding: '6px 16px',
              fontWeight: 700,
              fontFamily: 'inherit'
            }}
          >
            ADD
          </button>
        </div>
      </div>
      <button
        type='button'
        style={{
          background: 'var(--secondary)',
          color: 'var(--secondary-foreground)',
          border: 0,
          borderRadius: 'var(--radius-md)',
          padding: '10px 16px',
          fontWeight: 700,
          fontFamily: 'inherit'
        }}
      >
        Proceed to pay
      </button>
    </div>
  );
}

const meta = {
  title: 'Tokens/Overview',
  parameters: { docs: { description: { component: 'Design tokens of @kiranamart/tokens.' } } }
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Colors: Story = {
  render: (_args, { globals }) => <ColorsPage theme={globals.theme === 'dark' ? 'dark' : 'light'} />
};

export const Palette: Story = {
  render: () => (
    <div>
      <Scale name='Teal (primary)' scale={primitives.color.teal} />
      <Scale name='Saffron (secondary)' scale={primitives.color.saffron} />
      <Scale name='Neutral' scale={primitives.color.neutral} />
    </div>
  )
};

export const Typography: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      {Object.entries(primitives.fontSize).map(([k, v]) => (
        <div
          key={k}
          style={{ fontSize: `var(--text-${k})`, lineHeight: `var(--text-${k}--line-height)` }}
        >
          text-{k} ({v.size}px) · Fresh groceries in 10 minutes · 10 मिनट में ताज़ा सामान
        </div>
      ))}
    </div>
  )
};

export const Sample: Story = {
  render: () => <SamplePage />
};
