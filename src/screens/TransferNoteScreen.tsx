import React, { useState } from 'react';
import { View } from 'react-native';
import type { BrandId, ThemeMode } from '@ds/tokens';
import {
  Button,
  DismissibleSheet,
  FormScreenTemplate,
  FroalaRichTextEditor,
  Text,
  TextField,
  useTheme,
} from '@ds/ui';

export interface TransferNoteScreenProps {
  recipientName: string;
  activeBrand: BrandId;
  activeMode: ThemeMode;
  onCycleBrand: () => void;
  onToggleMode: () => void;
  onSubmitReceipt: (payload: { recipientName: string; amount: string; sanitizedNoteHtml: string }) => void;
}

/**
 * Kipu Product Feature Screen — Zero Raw Hex Colors!
 * Every color, radius, spacing, font family, and accessibility contract comes directly
 * from `@ds/tokens` & `@ds/ui` installed as versioned packages from `br1gonzales/hilos`.
 */
export function TransferNoteScreen({
  recipientName,
  activeBrand,
  activeMode,
  onCycleBrand,
  onToggleMode,
  onSubmitReceipt,
}: TransferNoteScreenProps) {
  const theme = useTheme();
  const [amount, setAmount] = useState<string>('250.00');
  const [noteHtml, setNoteHtml] = useState<string>('<p>Pago de <strong>servicios</strong> — diciembre.</p>');
  const [confirmOpen, setConfirmOpen] = useState<boolean>(false);

  const numericAmount = Number(amount);
  const amountError =
    !amount.trim() || Number.isNaN(numericAmount) || numericAmount <= 0
      ? 'Ingresa un monto válido mayor a S/ 0.00'
      : undefined;

  return (
    <View style={{ flex: 1, backgroundColor: theme.color.surface.canvas }}>
      <FormScreenTemplate
        title={`Enviar a ${recipientName}`}
        subtitle={`${theme.brandName} · ${activeBrand} (${activeMode})`}
        headerAction={
          <View style={{ flexDirection: 'row', gap: theme.space.xs }}>
            <Button
              variant="secondary"
              label="Marca"
              accessibilityHint="Cambia entre Brand A, Brand B y Brand C"
              onPress={onCycleBrand}
            />
            <Button
              variant="secondary"
              label={activeMode === 'light' ? 'Oscuro' : 'Claro'}
              accessibilityHint="Alterna entre modo claro y oscuro"
              onPress={onToggleMode}
            />
          </View>
        }
        footer={
          <Button
            label="Revisar envío"
            disabled={Boolean(amountError)}
            onPress={() => setConfirmOpen(true)}
          />
        }
      >
        <TextField
          label="Monto (S/)"
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          errorMessage={amountError}
        />

        <View style={{ gap: theme.space.xs }}>
          <Text variant="caption" weight="600" tone="primary">
            Nota enriquecida (Froala WebView + Sanitización XSS)
          </Text>
          <FroalaRichTextEditor
            initialHtml={noteHtml}
            onChangeSanitizedHtml={setNoteHtml}
          />
        </View>
      </FormScreenTemplate>

      {confirmOpen ? (
        <DismissibleSheet
          title="Confirmar transferencia"
          onDismiss={() => setConfirmOpen(false)}
        >
          <View style={{ gap: theme.space.md }}>
            <Text variant="title" weight="700">
              Confirmar S/ {amount}
            </Text>
            <Text variant="body" tone="muted">
              Desliza hacia abajo para cancelar o confirma para enviar a {recipientName}.
            </Text>
            <Button
              label="Confirmar ahora"
              onPress={() => {
                setConfirmOpen(false);
                onSubmitReceipt({
                  recipientName,
                  amount,
                  sanitizedNoteHtml: noteHtml,
                });
              }}
            />
          </View>
        </DismissibleSheet>
      ) : null}
    </View>
  );
}
