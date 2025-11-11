import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import {Alert, FlatList, Image, Text, RefreshControl, TouchableOpacity, View } from 'react-native'
import { SignOutButton } from '@/components/SignOutButton'
import {useTransactions} from "../../hooks/useTransactions";
import {useEffect, useState} from "react";
import PageLoader from '../../components/PageLoader';
import {styles} from "../../assets/styles/home.styles";
import { Ionicons } from '@expo/vector-icons';
import { TransactionItem } from '../../components/TransactionItem';
import NoTransactionsFound from '../../components/NoTransactionsFound';
import { theme } from '../../assets/styles/theme';
export default function Page() {
  const { user } = useUser();
  const router= useRouter();
  const {transactions, isLoading,loadData,deleteTransaction}= useTransactions (user.id);
  const [refreshing,setRefreshing] = useState(false) ;
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredTransactions =
    selectedFilter === 'All'
      ? transactions
      : transactions.filter((t) =>
          selectedFilter === 'Paper→Coin'
            ? t.type === 'paper_to_coin'
            : t.type === 'coin_to_paper'
        )
         const renderTransaction = ({ item }) => (
            <View style={styles.container}>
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

         
    useEffect(() => {
    loadData()
  },[loadData]);

  console.log("userId", user.id)
  const handleDelete = (id) =>{
    Alert.alert ("Delete Transaction", "Are you sure you want to delete this transaction?", [
          {text:"Cancel", style:"cancel"},
          {text:"Delete", style:"destructive", onPress: ()=> deleteTransaction(id)},
        ]);
      };

      const onRefresh = async () =>{
        setRefreshing(true);
        await loadData();
        setRefreshing(false);

       
      }




  if (isLoading && !refreshing) return <PageLoader />;


  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/*HEADER*/}
        <View style={styles.header}>

          
          {/*LEFT*/}
          <View style={styles.headerLeft}>
            <Image
              source={require ("../../assets/images/transparent.png")}
                style={styles.headerLogo}
                resizeMode="contain"/>
                <View style={styles.welcomeContainer}>
                  <Text style={styles.welcomeText}>Welcome, Admin</Text>
                  <Text style={styles.usernameText}>
                    {user?.emailAddresses[0]?.emailAddress.split("@")[0]}
                  </Text>
                </View>
          </View>
          {/*RIGHT*/}
          <View style={styles.headerRight}>
            {/*<TouchableOpacity style={styles.addButton} onPress={() => router.push ("/create")}>
              <Ionicons name="add" size={20} color="#2b2b2bff"/>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>*/}
            <SignOutButton/>
          </View>
          </View>
        </View>
  
        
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
        {/*Flatlist is a performant way to render long lists in React Native :3*/}
        {/*It render items lazily - only those on the screen.*/}
        <FlatList
        style={styles.transactionsList}
        contentContainerStyle={styles.transactionsListContent}
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({item}) => 
          <TransactionItem item={item} onDelete={handleDelete} />}
        ListEmptyComponent={<NoTransactionsFound/>}
        showVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
        


      </View>
      
    
  );
};