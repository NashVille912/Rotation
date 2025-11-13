import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export interface PlayerData {
  number: number;
  position: number;
}

interface PlayerSetupProps {
  homeTeam: string;
  awayTeam: string;
  homeColor: string;
  awayColor: string;
  onComplete: (homePlayers: PlayerData[], awayPlayers: PlayerData[]) => void;
}

const defaultPlayers = (): PlayerData[] => [
  { number: 1, position: 1 },
  { number: 2, position: 2 },
  { number: 3, position: 3 },
  { number: 4, position: 4 },
  { number: 5, position: 5 },
  { number: 6, position: 6 },
];

export const PlayerSetup: React.FC<PlayerSetupProps> = ({
  homeTeam,
  awayTeam,
  homeColor,
  awayColor,
  onComplete,
}) => {
  const [step, setStep] = useState<'home' | 'away'>('home');
  const [homePlayers, setHomePlayers] = useState<PlayerData[]>(defaultPlayers());
  const [awayPlayers, setAwayPlayers] = useState<PlayerData[]>(defaultPlayers());

  const currentTeamName = step === 'home' ? homeTeam : awayTeam;
  const currentColor = step === 'home' ? homeColor : awayColor;

  const getPlayer = (pos: number) =>
    (step === 'home' ? homePlayers : awayPlayers).find(p => p.position === pos);

  const updateNumber = (position: number, value: string) => {
    const parsed = parseInt(value, 10);
    const num = Number.isNaN(parsed) ? 0 : parsed;
    if (step === 'home') {
      setHomePlayers(prev => prev.map(p => (p.position === position ? { ...p, number: num } : p)));
    } else {
      setAwayPlayers(prev => prev.map(p => (p.position === position ? { ...p, number: num } : p)));
    }
  };

  const isStepValid = () => {
    const arr = step === 'home' ? homePlayers : awayPlayers;
    return arr.every(p => p.number > 0 && p.number <= 99);
  };

  const handleNext = () => {
    if (!isStepValid()) return;
    if (step === 'home') setStep('away');
    else onComplete(homePlayers, awayPlayers);
  };

  const handleBack = () => {
    if (step === 'away') setStep('home');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Configurar Jugadores</Text>

      <View style={styles.header}>
        <Text style={[styles.teamName, { color: currentColor }]}>{currentTeamName || (step === 'home' ? 'Local' : 'Visitante')}</Text>
        <Text style={styles.subtitle}>Asigna el número de camiseta a cada posición</Text>
      </View>

      {/* Front row */}
      <View style={styles.rowBlock}>
        <View style={styles.rowInputs}>
          {[4,3,2].map(pos => (
            <View key={pos} style={styles.inputGroup}>
              <Text style={styles.inputLabel}>P{pos}</Text>
              <TextInput
                keyboardType="number-pad"
                maxLength={2}
                style={[styles.input, { borderColor: currentColor }]}
                placeholder="#"
                placeholderTextColor="#64748b"
                value={(getPlayer(pos)?.number || '').toString()}
                onChangeText={(txt) => updateNumber(pos, txt)}
              />
            </View>
          ))}
        </View>
      </View>

      {/* Back row */}
      <View style={styles.rowBlock}>
        <View style={styles.rowInputs}>
          {[5,6,1].map(pos => (
            <View key={pos} style={styles.inputGroup}>
              <Text style={styles.inputLabel}>P{pos}</Text>
              <TextInput
                keyboardType="number-pad"
                maxLength={2}
                style={[styles.input, { borderColor: currentColor }]}
                placeholder="#"
                placeholderTextColor="#64748b"
                value={(getPlayer(pos)?.number || '').toString()}
                onChangeText={(txt) => updateNumber(pos, txt)}
              />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.actions}>
        {step === 'away' && (
          <TouchableOpacity style={[styles.btn, styles.secondary]} onPress={handleBack}>
            <Text style={styles.btnText}>← Volver</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.btn, isStepValid() ? styles.primary : styles.disabled]}
          onPress={handleNext}
          disabled={!isStepValid()}
        >
          <Text style={[styles.btnText, isStepValid() ? styles.primaryText : styles.disabledText]}>
            {step === 'home' ? 'Continuar →' : 'Iniciar Partido 🏐'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#f1f5f9',
    textAlign: 'center',
  },
  header: {
    alignItems: 'center',
    gap: 4,
  },
  teamName: {
    fontSize: 18,
    fontWeight: '800',
  },
  subtitle: {
    color: '#94a3b8',
    fontWeight: '600',
  },
  rowBlock: {
    backgroundColor: '#0b1220',
    borderRadius: 10,
    padding: 12,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'space-between',
  },
  inputGroup: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  inputLabel: {
    color: '#cbd5e1',
    fontWeight: '700',
    fontSize: 12,
  },
  input: {
    width: '100%',
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    color: '#f1f5f9',
    fontSize: 14,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
  },
  primary: {
    backgroundColor: '#10b981',
    borderColor: '#10b981',
  },
  primaryText: {
    color: '#0b1220',
  },
  secondary: {
    backgroundColor: '#0b1220',
    borderColor: '#334155',
  },
  disabled: {
    backgroundColor: '#334155',
    borderColor: '#334155',
  },
  disabledText: {
    color: '#cbd5e1',
  },
  btnText: {
    color: '#e2e8f0',
    fontWeight: '800',
  },
});

export default PlayerSetup;
