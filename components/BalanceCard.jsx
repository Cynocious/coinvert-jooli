import { View, Text } from "react-native";
import { styles } from "../assets/styles/home.styles";
import { COLORS } from "../constants/colors";

export const BalanceCard = ({ summary }) => {
  console.log("BalanceCard summary props:", summary)
  return (
    <View style={styles.balanceCard}>
      <Text style={styles.balanceTitle}>Total Convertion</Text>
      <Text style={styles.balanceAmount}>₱{parseFloat(summary.converted).toFixed(2)}</Text>
      <View style={styles.balanceStats}>
        <View style={styles.balanceStatItem}>
          <Text style={styles.balanceStatLabel}>Paper to Coin</Text>
          <Text style={[styles.balanceStatAmount, { color: COLORS.income }]}>
            ₱{parseFloat(summary.ptcResult).toFixed(2)}
          </Text>
        </View>
        
        <View style={[styles.balanceStatItem, styles.statDivider]} />
        <View style={styles.balanceStatItem}>
          <Text style={styles.balanceStatLabel}>Coin to Paper</Text>
          <Text style={[styles.balanceStatAmount, { color: COLORS.income }]}>
            ₱{Math.abs(parseFloat(summary.ctpResult)).toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  );
};