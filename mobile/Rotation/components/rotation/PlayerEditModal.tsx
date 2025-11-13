import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

interface PlayerEditModalProps {
  visible: boolean;
  team: 'home' | 'away';
  position: number | null;
  currentNumber: number | null;
  teamColor: string;
  onClose: () => void;
  onSave: (newNumber: number) => void;
}

export const PlayerEditModal: React.FC<PlayerEditModalProps> = ({
  visible,
  team,
  position,
  currentNumber,
  teamColor,
  onClose,
  onSave,
}) => {
  const [value, setValue] = useState<string>('');

  useEffect(() => {
    if (visible) {
      setValue(currentNumber ? String(currentNumber) : '');
    }
  }, [visible, currentNumber]);

  const valid = () => {
    const num = parseInt(value, 10);
    return !Number.isNaN(num) && num > 0 && num <= 99;
  };

  const handleSave = () => {
    if (!valid()) return;
    onSave(parseInt(value, 10));
  };

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Cambiar Número</Text>
          <Text style={styles.subtitle}>Equipo: {team === 'home' ? 'Local' : 'Visitante'} • Posición P{position}</Text>
          <TextInput
            style={[styles.input, { borderColor: teamColor }]}
            keyboardType="number-pad"
            maxLength={2}
            placeholder="#"
            placeholderTextColor="#64748b"
            value={value}
            onChangeText={setValue}
            autoFocus
          />
          <View style={styles.actions}>
            <TouchableOpacity style={[styles.btn, styles.cancel]} onPress={onClose}>
              <Text style={styles.btnText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, valid() ? styles.save : styles.disabled]}
              onPress={handleSave}
              disabled={!valid()}
            >
              <Text style={[styles.btnText, valid() ? styles.saveText : styles.disabledText]}>Guardar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#f1f5f9',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: '#f1f5f9',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  cancel: {
    backgroundColor: '#0b1220',
    borderColor: '#334155',
  },
  save: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  disabled: {
    backgroundColor: '#334155',
    borderColor: '#334155',
  },
  btnText: {
    fontWeight: '800',
    color: '#e2e8f0',
  },
  saveText: {
    color: '#0f172a',
  },
  disabledText: {
    color: '#94a3b8',
  },
});

export default PlayerEditModal;
