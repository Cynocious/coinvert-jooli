import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native'
import { useState } from 'react'
import { theme } from '../../assets/styles/theme'
import { Ionicons } from '@expo/vector-icons'
import { styles } from '../../assets/styles/home.styles'

const Stock = () => {
  // 🔹 Filter state (All / Paper→Coin / Coin→Paper)
  const [selectedFilter, setSelectedFilter] = useState('All')

  // 🔹 Sample transaction data (you’ll replace with backend data later)
  const transactions = [
    {
      id: '1',
      type: 'paper_to_coin',
      amount: 100,
      date: 'Oct 10, 2025 - 2:30 PM',
      points: 10,
    },
    {
      id: '2',
      type: 'coin_to_paper',
      amount: 50,
      date: 'Oct 9, 2025 - 11:45 AM',
      points: 5,
    },
  ]

  // 🔹 Filter transactions based on type
  const filteredTransactions =
    selectedFilter === 'All'
      ? transactions
      : transactions.filter((t) =>
          selectedFilter === 'Paper→Coin'
            ? t.type === 'paper_to_coin'
            : t.type === 'coin_to_paper'
        )

  // 🔹 Render transaction card
  const renderTransaction = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.iconContainer}>
        <Ionicons name="swap-horizontal" size={22} color={theme.colors.accent} />
      </View>

      <View style={styles.info}>
        <Text style={styles.type}>
          {item.type === 'paper_to_coin' ? 'Paper → Coin' : 'Coin → Paper'}
        </Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>

      <View style={styles.amountContainer}>
        <Text style={styles.amount}>₱{item.amount.toFixed(2)}</Text>
        <Text style={styles.points}>+{item.points} pts</Text>
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      <Text style={styles.welcomeText}>Transaction History</Text>
      <Text style={styles.usernameText}>View all your past exchanges</Text>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {['All', 'Paper→Coin', 'Coin→Paper'].map((label) => (
          <TouchableOpacity
            key={label}
            style={[
              styles.filterButton,
              selectedFilter === label && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedFilter(label)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === label && styles.filterTextActive,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Transaction List */}
      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={renderTransaction}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  )
}

export default Stock
