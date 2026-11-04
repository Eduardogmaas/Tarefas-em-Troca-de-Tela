import styled, { css } from 'styled-components/native';
import { ActivityIndicator, TouchableOpacityProps } from 'react-native';
import { ReactNode } from 'react';

type Variant = 'primary' | 'success' | 'danger' | 'secondary';

interface ButtonProps extends TouchableOpacityProps {
  variant?: Variant;
  loading?: boolean;
  children: ReactNode;
}

const variantStyles = {
  primary: css`
    background-color: ${({ theme }) => theme.colors.primary};
  `,
  success: css`
    background-color: ${({ theme }) => theme.colors.success};
  `,
  danger: css`
    background-color: ${({ theme }) => theme.colors.danger};
  `,
  secondary: css`
    background-color: transparent;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border};
  `,
};

const textColorByVariant = {
  primary: 'onPrimary',
  success: 'onSuccess',
  danger: 'onDanger',
  secondary: 'textPrimary',
} as const;

const StyledButton = styled.TouchableOpacity<{ variant: Variant; disabled?: boolean }>`
  padding: ${({ theme }) => theme.spacing.md}px;
  border-radius: ${({ theme }) => theme.radius.md}px;
  align-items: center;
  justify-content: center;
  opacity: ${({ disabled }) => (disabled ? 0.5 : 1)};
  ${({ variant }) => variantStyles[variant]}
`;

const ButtonText = styled.Text<{ variant: Variant }>`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme, variant }) => theme.colors[textColorByVariant[variant]]};
`;

export function Button({ variant = 'primary', loading, children, disabled, ...rest }: ButtonProps) {
  return (
    <StyledButton variant={variant} disabled={disabled || loading} activeOpacity={0.8} {...rest}>
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? '#000' : '#fff'} />
      ) : (
        <ButtonText variant={variant}>{children}</ButtonText>
      )}
    </StyledButton>
  );
}
