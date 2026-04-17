import React, { useEffect, useState, Modal, Pressable, TouchableOpacity } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import HabitList from './src/components/HabitList';
import { Habit } from './src/types/Habit';
import { globalStyles } from './src/styles/global';
import { fetchHabits, toggleHabit, deleteHabit } from './src/utils/handle-api';
import { StatsScreen } from './src/components/StatsScreen'
import { Image } from './src/componets/assets'

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [logoError, setLogoError] = useState<boolean>(false);
  const [filter, setFilter] = useState<'all'|'completed'|'pending'>('all')

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    setLoading(true);
    const data = await fetchHabits();
    setHabits(data);
    setLoading(false);
  };

  const handleToggle = async (id: string) => {
    const updated = await toggleHabit(id);
    setHabits(prev =>
      prev.map(h => (h.id === id ? { ...h, completedToday: updated.completedToday } : h))
    );
  };

  const handleDelete = async (id: string) => {
    await deleteHabit(id);
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const useFilter = async (id: string) => {
    if filter.id == 'all':
      return all;
    elif filter.id == 'completed':
      return completedToday === true
    elif filter.id === 'pending':
      return completedToday === false
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
      ]}
    >
      <View style={globalStyles.primaryColor}>
        {/* TODO Q2b — exibir Image ou Text com renderização condicional */}
        if(loading == completed):
          <Text style={globalStyles.backgroundColor}>Rastreador de Hábitos</Text>
          <Text style={styles.subtitle}>{habits.length} hábito(s) cadastrado(s)</Text>
        else:
          print(logoError)
      </View>

      {/* TODO Q4b — adicionar botões de filtro (Todos / Concluídos / Pendentes) */}
      <Pressable>filter.id</Pressable>

      {/* TODO Q2c — exibir ActivityIndicator quando loading for true */}
      {loading ? (
        <ActivityIndicator size="large" color="#5C6BC0" style={styles.loader} />
      ) : (
        <HabitList
          habits={habits}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      )}

      {/* TODO Q5b — adicionar Button "Ver Estatísticas" e Modal do StatsScreen */}
      <Pressable title = "Ler Estátisticas">
        onToggle = handleToggle(
          <Modal>
            <StatsScreen>
              animationType="slide"
              <TouchableOpacity onToggle>
                "Fechar"
              </TouchableOpacity>
            </StatsScreen>
          </Modal>
        )
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#5C6BC0',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#C5CAE9',
    marginTop: 2,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});