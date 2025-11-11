import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../assets/styles/home.styles";
import { COLORS } from "../constants/colors";
import { formatDate } from "../lib/utils";
import { formatType } from "../lib/formatType";

// Map categories to their respective icons
const CATEGORY_ICONS = {
  paper_to_coin: "cash",
  coin_to_paper: "stop-circle",
};

export const TransactionItem = ({ item, onDelete }) => {
  const iconName = CATEGORY_ICONS[item.type] || "cash";

  return (
    <View style={styles.transactionCard} key={item.id}>
      <TouchableOpacity style={styles.transactionContent}>
        <View style={styles.categoryIconContainer}>
          <Ionicons name={iconName} size={22} color={COLORS.dark} />
        </View>
        <View style={styles.transactionLeft}>
          <Text style={styles.transactionTitle}>{formatType(item.type)}</Text>
          <Text style={styles.transactionCategory}>₱{item.from_denom} - ₱{item.to_denom}</Text>
        </View>
        <View style={styles.transactionRight}>
          <Text style={styles.transactionAmount}>₱{item.amount}</Text>
          <Text style={styles.transactionDate}>{formatDate(item.created_at)}</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={styles.deleteButton} onPress={() => onDelete(item.id)}>
        <Ionicons name="trash-outline" size={20} color={COLORS.red} />
      </TouchableOpacity>
    </View>
  );
};