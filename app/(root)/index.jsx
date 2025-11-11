import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { Link, useRouter } from 'expo-router'
import {Alert, FlatList, Image, Text, RefreshControl, TouchableOpacity, View, } from 'react-native'
import { SignOutButton } from '@/components/SignOutButton'
import {useTransactions} from "../../hooks/useTransactions";
import {useEffect, useState} from "react";
import PageLoader from '../../components/PageLoader';
import {styles} from "../../assets/styles/home.styles";
import { Ionicons } from '@expo/vector-icons';
import { BalanceCard } from '../../components/BalanceCard';
import { TransactionItem } from '../../components/TransactionItem';
import NoTransactionsFound from '../../components/NoTransactionsFound';
import { Redirect } from "expo-router";

export default function Index() {
  return <Redirect href="/(tabs)/home" />;
}

