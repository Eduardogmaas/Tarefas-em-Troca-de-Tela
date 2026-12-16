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
  ${({ variant }) => variantStyles[variant]}
  ${({ theme, disabled }) => disabled && css`
    background-color: ${theme.colors.background};
    border-width: 1px;
    border-color: ${theme.colors.border};
  `}
`;

const ButtonText = styled.Text<{ variant: Variant; disabled?: boolean }>`
  font-size: ${({ theme }) => theme.typography.sizes.body}px;
  font-weight: ${({ theme }) => theme.typography.weights.medium};
  color: ${({ theme, variant, disabled }) => disabled ? theme.colors.textSecondary : theme.colors[textColorByVariant[variant]]};
`;

export function Button({ variant = 'primary', loading, children, disabled, ...rest }: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <StyledButton variant={variant} disabled={isDisabled} activeOpacity={0.8} accessibilityState={{ disabled: !!isDisabled, busy: !!loading }} {...rest}>
      {loading ? (
        <ActivityIndicator color={isDisabled ? '#5C636F' : variant === 'secondary' ? '#2E323A' : '#fff'} />
      ) : (
        <ButtonText variant={variant} disabled={!!isDisabled}>{children}</ButtonText>
      )}
    </StyledButton>
  );
}
