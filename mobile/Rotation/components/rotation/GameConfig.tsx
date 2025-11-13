import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

interface GameConfigProps {
  homeTeam: string;
  awayTeam: string;
  homeColor: string;
  awayColor: string;
  sets: 3 | 5 | null;
  points: 15 | 25 | null;
  startingLeftSide: 'home' | 'away';
  startingServe: 'home' | 'away';
  onHomeTeamChange: (name: string) => void;
  onAwayTeamChange: (name: string) => void;
  onHomeColorChange: (color: string) => void;
  onAwayColorChange: (color: string) => void;
  onSetsChange: (sets: 3 | 5) => void;
  onPointsChange: (points: 15 | 25) => void;
  onStartingSideChange: (side: 'home' | 'away') => void;
  onStartingServeChange: (team: 'home' | 'away') => void;
  onContinue: () => void;
}

export const GameConfig: React.FC<GameConfigProps> = ({
  homeTeam,
  awayTeam,
  homeColor,
  awayColor,
  sets,
  points,
  startingLeftSide,
  startingServe,
  onHomeTeamChange,
  onAwayTeamChange,
  onHomeColorChange,
  onAwayColorChange,
  onSetsChange,
  onPointsChange,
  onStartingSideChange,
  onStartingServeChange,
  onContinue,
}) => {
  const isComplete = 
    homeTeam.trim() !== '' && 
    awayTeam.trim() !== '' && 
    sets !== null && 
    points !== null;

  const PRESET_COLORS = [
    '#FFFFFF', // white
    '#FF0000', // red
    '#0057B7', // blue
    '#000000', // black
    '#FFD300', // yellow
    '#008000', // green
    '#FF6F00', // orange
    '#6EC6FF', // light-blue
    '#800020', // maroon
    '#6A0DAD', // purple
    '#808080', // gray
    '#FF71AF', // pink
    '#00B8D4', // aqua
    '#D4AF37', // gold
    '#C0C0C0', // silver
    '#F5F5DC', // beige
    '#000080', // navy
    '#808000', // olive
    '#C7F700', // lime
    '#FF00A8', // fuchsia
  ];
  const isValidHex = (val: string) => /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(val.trim());

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>🏐 Volleyball 🏐</Text>
      
      {/* Nombres de equipos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nombres de los Equipos</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Equipo Local</Text>
          <TextInput
            style={[styles.input, { borderColor: homeColor }]}
            placeholder="Ej: Tigres"
            placeholderTextColor="#64748b"
            value={homeTeam}
            onChangeText={onHomeTeamChange}
            maxLength={20}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Equipo Visitante</Text>
          <TextInput
            style={[styles.input, { borderColor: awayColor }]}
            placeholder="Ej: Leones"
            placeholderTextColor="#64748b"
            value={awayTeam}
            onChangeText={onAwayTeamChange}
            maxLength={20}
          />
        </View>
      </View>

      {/* Colores de equipos */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Colores de los Equipos</Text>

        {/* Home color */}
        <View style={styles.colorRow}>
          <View style={styles.colorHeader}>
            <View style={[styles.colorDot, { backgroundColor: homeColor }]} />
            <Text style={styles.colorLabel}>Local</Text>
          </View>
          <View style={styles.palette}>
            {PRESET_COLORS.map((c) => (
              <TouchableOpacity
                key={`home-${c}`}
                style={[styles.swatch, { backgroundColor: c }, homeColor === c && styles.swatchSelected]}
                onPress={() => onHomeColorChange(c)}
              />
            ))}
          </View>
          <TextInput
            style={styles.hexInput}
            placeholder="#10b981"
            placeholderTextColor="#64748b"
            value={homeColor}
            onChangeText={(txt) => { if (isValidHex(txt)) onHomeColorChange(txt); }}
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={7}
          />
        </View>

        {/* Away color */}
        <View style={styles.colorRow}>
          <View style={styles.colorHeader}>
            <View style={[styles.colorDot, { backgroundColor: awayColor }]} />
            <Text style={styles.colorLabel}>Visitante</Text>
          </View>
          <View style={styles.palette}>
            {PRESET_COLORS.map((c) => (
              <TouchableOpacity
                key={`away-${c}`}
                style={[styles.swatch, { backgroundColor: c }, awayColor === c && styles.swatchSelected]}
                onPress={() => onAwayColorChange(c)}
              />
            ))}
          </View>
          <TextInput
            style={styles.hexInput}
            placeholder="#ef4444"
            placeholderTextColor="#64748b"
            value={awayColor}
            onChangeText={(txt) => { if (isValidHex(txt)) onAwayColorChange(txt); }}
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={7}
          />
        </View>
      </View>

      {/* Cantidad de sets */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cantidad de Sets</Text>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.optionButton, sets === 3 && styles.selectedButton]}
            onPress={() => onSetsChange(3)}
          >
            <Text style={[styles.buttonText, sets === 3 && styles.selectedText]}>3 Sets</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.optionButton, sets === 5 && styles.selectedButton]}
            onPress={() => onSetsChange(5)}
          >
            <Text style={[styles.buttonText, sets === 5 && styles.selectedText]}>5 Sets</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Puntos por set */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Puntos por Set</Text>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[styles.optionButton, points === 15 && styles.selectedButton]}
            onPress={() => onPointsChange(15)}
          >
            <Text style={[styles.buttonText, points === 15 && styles.selectedText]}>15 Puntos</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.optionButton, points === 25 && styles.selectedButton]}
            onPress={() => onPointsChange(25)}
          >
            <Text style={[styles.buttonText, points === 25 && styles.selectedText]}>25 Puntos</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Posición inicial */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Posición Inicial (Lado Izquierdo)</Text>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              startingLeftSide === 'away' && styles.selectedButton,
              { borderColor: awayColor }
            ]}
            onPress={() => onStartingSideChange('away')}
          >
            <Text style={[styles.buttonText, startingLeftSide === 'away' && styles.selectedText]}>
              {awayTeam || 'Visitante'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.optionButton,
              startingLeftSide === 'home' && styles.selectedButton,
              { borderColor: homeColor }
            ]}
            onPress={() => onStartingSideChange('home')}
          >
            <Text style={[styles.buttonText, startingLeftSide === 'home' && styles.selectedText]}>
              {homeTeam || 'Local'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Saque inicial */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saque Inicial</Text>
        <View style={styles.buttonGroup}>
          <TouchableOpacity
            style={[
              styles.optionButton,
              startingServe === 'away' && styles.selectedButton,
              { borderColor: awayColor }
            ]}
            onPress={() => onStartingServeChange('away')}
          >
            <Text style={[styles.buttonText, startingServe === 'away' && styles.selectedText]}>
              {awayTeam || 'Visitante'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.optionButton,
              startingServe === 'home' && styles.selectedButton,
              { borderColor: homeColor }
            ]}
            onPress={() => onStartingServeChange('home')}
          >
            <Text style={[styles.buttonText, startingServe === 'home' && styles.selectedText]}>
              {homeTeam || 'Local'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Botón continuar */}
      <TouchableOpacity
        style={[styles.continueButton, !isComplete && styles.disabledButton]}
        onPress={onContinue}
        disabled={!isComplete}
      >
        <Text style={styles.continueText}>Continuar</Text>
      </TouchableOpacity>

      {isComplete && (
        <View style={styles.summary}>
          <Text style={styles.summaryText}>
            ✓ <Text style={{ color: homeColor }}>■</Text> {homeTeam} vs {awayTeam} <Text style={{ color: awayColor }}>■</Text>
          </Text>
          <Text style={styles.summaryText}>✓ {sets} sets a {points} puntos</Text>
        </View>
      )}

      <View style={{ height: 20 }} />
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
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#f1f5f9',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#cbd5e1',
    marginBottom: 10,
  },
  colorRow: {
    backgroundColor: '#0b1220',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    gap: 8,
  },
  colorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#1e293b',
  },
  colorLabel: {
    color: '#cbd5e1',
    fontWeight: '700',
  },
  palette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  swatch: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  swatchSelected: {
    borderColor: '#e2e8f0',
  },
  hexInput: {
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderColor: '#334155',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    color: '#f1f5f9',
    fontSize: 12,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderRadius: 8,
    padding: 10,
    color: '#f1f5f9',
    fontSize: 14,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 10,
  },
  optionButton: {
    flex: 1,
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderColor: '#334155',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#0ea5e9',
    borderColor: '#0ea5e9',
  },
  buttonText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedText: {
    color: '#fff',
    fontWeight: '700',
  },
  continueButton: {
    backgroundColor: '#10b981',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#334155',
    opacity: 0.5,
  },
  continueText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  summary: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#1e293b',
    borderRadius: 8,
    gap: 6,
  },
  summaryText: {
    color: '#cbd5e1',
    fontSize: 12,
    textAlign: 'center',
  },
});
