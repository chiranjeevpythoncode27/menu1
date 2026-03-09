import React, { useState } from 'react';
import './menu.css';

const MenuPage = () => {
  // State for active category, search term, and cart
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Helper function to format prices (prevents Hindi numeral conversion)
  const formatPrice = (price) => {
    // Force regular English numerals and prevent locale-based formatting
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Sample menu data
   
  const menuItems = [
    {
      id: 1,
      name: 'Aloo Paratha',
      price: 129,
      image: 'https://tse4.mm.bing.net/th/id/OIP.MC4Gb1oa1nG_K93I0OmTPAHaE7?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Onion Paratha',
      price: 129,
      image: 'https://tse3.mm.bing.net/th/id/OIP.6q92JU3ukrwESSeA3YwclgHaE3?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Gobi Paratha',
      price: 129,
      image: 'https://tse3.mm.bing.net/th/id/OIP.PAHiyy79DT4AA1aUKnZUnwHaE6?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Paneer Paratha',
      price: 149,
      image: 'https://tse1.mm.bing.net/th/id/OIP.WcHvxEViPx07pchLwy97dgHaE7?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },   {
      id: 1,
      name: 'Mix Paratha',
      price: 149,
      image: 'https://tse3.mm.bing.net/th/id/OIP.nKF1zZsqZVTWcYVOj2lqLwAAAA?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Plain Paratha',
      price: 49,
      image: 'https://tse1.mm.bing.net/th/id/OIP.LJkiTxMwsXc7fUFEJ1xwxAHaHa?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Puri Bhaji',
      price: 149,
      image: 'https://tse4.mm.bing.net/th/id/OIP.sx42-34Y0auMo2kdC5KaQQHaE8?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Poha/Vermicelli',
      price: 129,
      image: 'https://tse3.mm.bing.net/th/id/OIP.FjqiXKhr3EzHz8XLvRABtwHaE-?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Plain Omelette',
      price: 99,
      image: 'https://tse1.mm.bing.net/th/id/OIP.U79veYtgXPsYW4Gzut1FZgHaFj?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Bread Omelette',
      price: 129,
      image: 'https://tse4.mm.bing.net/th/id/OIP._9qxXPNwHDy1tFF29wxlOgHaF6?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Half Fry',
      price: 99,
      image: 'https://tse1.mm.bing.net/th/id/OIP.ZKG9r0ef1yOf2Bv73QotKgHaEK?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Boiled Egg',
      price: 99,
      image: 'https://tse4.mm.bing.net/th/id/OIP.CjLLa0ZSrLVqnzlp06kPCQHaHa?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Veg Sandwich',
      price: 149,
      image: 'https://tse4.mm.bing.net/th/id/OIP.Y5e0_Bz36nsY9H_JtA02aAHaFj?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Plain Maggi',
      price: 99,
      image: 'https://tse2.mm.bing.net/th/id/OIP.0kEkgreY-lc8JCPOTBB2GAHaE9?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Vegetable Maggi',
      price: 129,
      image: 'https://tse2.mm.bing.net/th/id/OIP.0kEkgreY-lc8JCPOTBB2GAHaE9?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Tea',
      price: 79,
      image: 'https://tse4.mm.bing.net/th/id/OIP.2JVwm5jbzoANWnilCBmrTgHaE7?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Black Tea',
      price: 79,
      image: 'https://tse2.mm.bing.net/th/id/OIP.2IZkDioxbizUu-xwVq-z1QHaFG?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Lemon Tea',
      price: 79,
      image: 'https://tse2.mm.bing.net/th/id/OIP.mL54jLVieCVKGzGvx0aG2wHaHa?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Coffee',
      price: 119,
      image: 'https://tse3.mm.bing.net/th/id/OIP.7igJCLa_q7NrIzHKm8dLugHaFj?pid=Api&P=0&h=180',
      category: 'Breakfast'
    },
       {
      id: 1,
      name: 'Mix Pakoda',
      price: 179,
      image: 'https://tse1.mm.bing.net/th/id/OIP.udX5mRPnota-ezh_B-bPdwHaE8?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
          {
      id: 1,
      name: 'Chilli Pakoda',
      price: 199,
      image: 'https://tse1.mm.bing.net/th/id/OIP.udX5mRPnota-ezh_B-bPdwHaE8?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Veg Manchurian',
      price: 299,
      image: 'https://tse4.mm.bing.net/th/id/OIP.oFuuyuPigtQ7DELqOlW67gHaE6?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Hakka Noodles',
      price: 299,
      image: 'https://tse3.mm.bing.net/th/id/OIP.uvOeLshQJg6uaoeKsVe-7gHaHa?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Chilli Potato',
      price: 299,
      image: 'https://tse4.mm.bing.net/th/id/OIP.Djzliw9pzSH7imnrkKJzTAHaEK?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Honey Chilli Potato',
      price: 299,
      image: 'https://tse4.mm.bing.net/th/id/OIP.Djzliw9pzSH7imnrkKJzTAHaEK?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'French Fries',
      price: 249,
      image: 'https://tse4.mm.bing.net/th/id/OIP.bjwIfbyk1X9FvFq6IMgHAAHaFj?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Peri-Peri',
      price: 199,
      image: 'https://tse1.mm.bing.net/th/id/OIP.ZKJPDV21uI5ocX1b1AnDLgHaJ4?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Peanut Masala',
      price: 149,
      image: 'https://tse1.mm.bing.net/th/id/OIP.udy2Oo5fLWUMX-JPUv2QFwHaF7?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Roasted Papad',
      price: 49,
      image: 'https://tse1.mm.bing.net/th/id/OIP.ZTuGAjmuzjJx6lo9kmW2vQHaG9?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Masala Papad',
      price: 79,
      image: 'https://tse3.mm.bing.net/th/id/OIP.Lvya7Jvas9e44FzLMvQMwQHaE8?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Sweet Corn',
      price: 249,
      image: 'https://tse2.mm.bing.net/th/id/OIP.c6PuffBxj3hLCTyfCDaDrQHaFj?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Spicy Cripsy Corn',
      price: 299,
      image: 'https://tse1.mm.bing.net/th/id/OIP.81dunQmjxj1N2r1Hs3wr_AHaDv?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Chilly Mashroom',
      price: 299,
      image: 'https://tse2.mm.bing.net/th/id/OIP.YCaA2E7uyXbCDK3M2N8fnQHaHa?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Chicken Fry',
      price: 299,
      image: 'https://tse4.mm.bing.net/th/id/OIP.brNMYPakson2xZqBhBL6-wHaE8?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Dry Chicken Masala',
      price: 299,
      image: 'https://tse3.mm.bing.net/th/id/OIP.WRrzt9tvakhTJzRAGiWsrQAAAA?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Chilli Chicken',
      price: 349,
      image: 'https://tse4.mm.bing.net/th/id/OIP.MR51ENyEKQ7YCeSqr1TUUgHaEK?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Fish Pakoda',
      price: 349,
      image: 'https://tse4.mm.bing.net/th/id/OIP.E4XohVHHFtVsyRRhglu5wAHaGh?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Chicken Manchurian',
      price: 349,
      image: 'https://tse2.mm.bing.net/th/id/OIP.9-E--7p1vzzQd6d-ugEAVwHaFj?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Crispy Honey Chicken',
      price: 399,
      image: 'https://tse4.mm.bing.net/th/id/OIP.n1xESGhorGsB-dVh74TWqAHaE7?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
       
          {
      id: 1,
      name: 'Chicken Drum Sticks',
      price: 399,
      image: 'https://tse3.mm.bing.net/th/id/OIP.-9m_-P3uV_LRZ16b4H3JIQHaE8?pid=Api&P=0&h=180',
      category: 'Chinese'
    },
          {
      id: 1,
      name: 'Dal Tadka',
      price: 299,
      image: 'https://tse4.mm.bing.net/th/id/OIP.dkMSAfIB56j5IB9QPWIEIAHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
       
                 {
      id: 1,
      name: 'Dal Fry',
      price: 299,
      image: 'https://tse3.mm.bing.net/th/id/OIP.VHxE0gj6vJcGxjefRhpY8AHaHp?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Mix Dal',
      price: 299,
      image: 'https://tse2.mm.bing.net/th/id/OIP.DInsUkSgdKcLs7q_gpm-ZgHaEK?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Dal Makhani',
      price: 319,
      image: 'https://tse3.mm.bing.net/th/id/OIP.sRCj9O7ggfASPKTWDKdW8gHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Pindi Chhole',
      price: 369,
      image: 'https://tse3.mm.bing.net/th/id/OIP.L2aA1HOu6QRvP7oNxdNgcwHaEK?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Kadhai Paneer',
      price: 419,
      image: 'https://tse4.mm.bing.net/th/id/OIP.GN0I353wsuP4YYs6vyuuywHaFj?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Paneer Butter Masala',
      price: 419,
      image: 'https://tse4.mm.bing.net/th/id/OIP.IZbxlBWbALwRlTHY0qxLdQHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Sahi Paneer',
      price: 439,
      image: 'https://tse2.mm.bing.net/th/id/OIP.FX9XmihQ_pcsPrywmU7nxQHaHg?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Paneer Lababdar',
      price: 439,
      image: 'https://tse4.mm.bing.net/th/id/OIP.CLtVbTBmThrexCTo4LY5HAHaEK?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Kali Mirch Paneer',
      price: 449,
      image: 'https://tse2.mm.bing.net/th/id/OIP.PHZ-_VdzOg6K4ht_Wjo6twHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Matar Paneer',
      price: 399,
      image: 'https://tse4.mm.bing.net/th/id/OIP.YuBlZO2nFEYz4IWHmksy1AHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Paneer Bhurji',
      price: 399,
      image: 'https://tse2.mm.bing.net/th/id/OIP.8-IQmHwfzIuD7m48E3pf9gHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Paneer Do Pyaja',
      price: 399,
      image: 'https://tse3.mm.bing.net/th/id/OIP.hHIvMJsP0daPvz1f8ehGfQHaE6?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Dum Aloo',
      price: 379,
      image: 'https://tse4.mm.bing.net/th/id/OIP.2PLwtqsjvuEtfwzHHUlvzwHaFj?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Matar Mashroom',
      price: 419,
      image: 'https://tse4.mm.bing.net/th/id/OIP.iF4hUT2gHOTaGXDTFbNrQAHaE5?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Mashroom Masala ',
      price: 459,
      image: 'https://tse3.mm.bing.net/th/id/OIP.nOg-fn_-wDXCQWc1de4zkgHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Mix Veg',
      price: 249,
      image: 'https://tse2.mm.bing.net/th/id/OIP.2PlmAh-G17-Yvl-R_aMNSgHaHZ?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Aloo jerra',
      price: 249,
      image: 'https://tse2.mm.bing.net/th/id/OIP.oK-L8ZX6ITfnQMHZwTwgmAHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Aloo Gobi',
      price: 249,
      image: 'https://tse4.mm.bing.net/th/id/OIP.G817p1O4XLoRCtXXfHqSQgHaHa?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Paneer Nukhat',
      price: 479,
      image: 'https://tse4.mm.bing.net/th/id/OIP.EGcXS0n98kU8hr95GcGBsgHaE7?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Dal Handi',
      price: 399,
      image: 'https://tse3.mm.bing.net/th/id/OIP.bv5kZm8FeIplKkEfuQDJBQHaFj?pid=Api&P=0&h=180',
      category: 'Veg Main Course '
    },
                 {
      id: 1,
      name: 'Kali Mirch Chicken HALF',
      price: 289,
      image: 'https://tse3.mm.bing.net/th/id/OIP.iNy1hXcm6L7ZjkLXhFGqgwHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },
                     {
      id: 1,
      name: 'Kali Mirch Chicken FULL',
      price: 549,
      image: 'https://tse3.mm.bing.net/th/id/OIP.iNy1hXcm6L7ZjkLXhFGqgwHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Butter Chicken HALF',
      price: 289,
      image: 'https://tse1.mm.bing.net/th/id/OIP.7VCxVpMXwqKqTpxPqepV0gHaGP?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Butter Chicken FULL',
      price: 549,
      image: 'https://tse1.mm.bing.net/th/id/OIP.7VCxVpMXwqKqTpxPqepV0gHaGP?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Kumaoni Chicken HALF',
      price: 319,
      image: 'https://tse4.mm.bing.net/th/id/OIP.W7cFLhCHObYy9wZzlt29twAAAA?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Kumaoni Chicken FULL',
      price: 499,
      image: 'https://tse4.mm.bing.net/th/id/OIP.W7cFLhCHObYy9wZzlt29twAAAA?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Lemon Chicken HALF',
      price: 319,
      image: 'https://tse4.mm.bing.net/th/id/OIP.wwxqvLOh3rZnbX4Z1iSMGAHaE8?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Lemon Chicken FULL',
      price: 499,
      image: 'https://tse4.mm.bing.net/th/id/OIP.wwxqvLOh3rZnbX4Z1iSMGAHaE8?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Kadhai Chicken HALF',
      price: 319,
      image: 'https://tse3.mm.bing.net/th/id/OIP.LsKRmRnJ--6Y_h0D4zUOBQHaE8?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Kadhai Chicken FULL',
      price: 549,
      image: 'https://tse3.mm.bing.net/th/id/OIP.LsKRmRnJ--6Y_h0D4zUOBQHaE8?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Chicken Tikka Masala HALF',
      price: 339,
      image: 'https://tse3.mm.bing.net/th/id/OIP.AHVcHNpXiWO2ohw-VmBfSwHaFj?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Chicken Tikka Masala FULL',
      price: 659,
      image: 'https://tse3.mm.bing.net/th/id/OIP.AHVcHNpXiWO2ohw-VmBfSwHaFj?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Chicken Curry HALF',
      price: 289,
      image: 'https://tse4.mm.bing.net/th/id/OIP.ZEXL4ROmzCyjreI0QpfpdQHaHa?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Chicken Curry FULL',
      price: 549,
      image: 'https://tse4.mm.bing.net/th/id/OIP.ZEXL4ROmzCyjreI0QpfpdQHaHa?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Fish Cury HALF',
      price: 289,
      image: 'https://tse2.mm.bing.net/th/id/OIP.eY_SWTFQEzIxv3oWS4EtRQHaFj?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Fish Curry FULL',
      price: 549,
      image: 'https://tse2.mm.bing.net/th/id/OIP.eY_SWTFQEzIxv3oWS4EtRQHaFj?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Egg Curry HALF',
      price: 319,
      image: 'https://tse4.mm.bing.net/th/id/OIP.6jc1NLhDzqAc0D1IBFHvnQHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Egg Curry FULL',
      price: 529,
      image: 'https://tse4.mm.bing.net/th/id/OIP.6jc1NLhDzqAc0D1IBFHvnQHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },              {
      id: 1,
      name: 'Kumaoni Mutton HALF',
      price: 349,
      image: 'https://tse4.mm.bing.net/th/id/OIP.fCW_II4Ape_hTRuqrUuaZwHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },
                {
      id: 1,
      name: 'Kumaoni Mutton FULL',
      price: 699,
      image: 'https://tse4.mm.bing.net/th/id/OIP.fCW_II4Ape_hTRuqrUuaZwHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },            {
      id: 1,
      name: 'Mutton Saagwala HALF',
      price: 389,
      image: "https://tse3.mm.bing.net/th/id/OIP.aBdyl4eFN_SyZwsQSNoingHaEK?pid=Api&P=0&h=180",
      category: 'Non Veg Main Course '
    },            {
      id: 1,
      name: 'Mutton Saagwala FULL',
      price: 779,
      image: 'https://tse3.mm.bing.net/th/id/OIP.aBdyl4eFN_SyZwsQSNoingHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },            {
      id: 1,
      name: 'Mutton RaRa HALF',
      price: 499,
      image: 'https://tse3.mm.bing.net/th/id/OIP.PKHVxwpwQnxOgSoglzolTgHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },            {
      id: 1,
      name: 'Mutton RaRa FULL',
      price: 789,
      image: 'https://tse3.mm.bing.net/th/id/OIP.PKHVxwpwQnxOgSoglzolTgHaEK?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },            {
      id: 1,
      name: 'Mutton Curry HALF',
      price: 349,
      image: 'https://tse1.mm.bing.net/th/id/OIP.dYhB3HQ-dNMz4TXEmoOX8AHaE8?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },            {
      id: 1,
      name: 'Mutton Curry FULL',
      price: 699,
      image: 'https://tse1.mm.bing.net/th/id/OIP.dYhB3HQ-dNMz4TXEmoOX8AHaE8?pid=Api&P=0&h=180',
      category: 'Non Veg Main Course '
    },            
               {
      id: 1,
      name: 'Potato Tikka',
      price: 299,
      image: 'https://tse2.mm.bing.net/th/id/OIP.iA3FofS1VN4BuXzbhtt-ewHaEK?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },
           {
      id: 1,
      name: 'Paneer Tikka',
      price: 399,
      image: 'https://tse3.mm.bing.net/th/id/OIP.rmfdec0BPpCFEx2zxrK2hAHaGM?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Afgani Paneer Tikka ',
      price: 449,
      image: 'https://tse3.mm.bing.net/th/id/OIP.HRZP-rcXZLq6A9vcb7RdmgHaEK?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Mashroom Tikka',
      price: 449,
      image: 'https://tse2.mm.bing.net/th/id/OIP.lZX-3hpXJr7tbbXD2gGiiQHaEK?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Pahari roasted Chaap',
      price: 399,
      image: 'https://tse2.mm.bing.net/th/id/OIP.wXBe5fycSpRflaDR4CrytQHaD4?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Malai Chaap',
      price: 449,
      image: 'https://tse1.mm.bing.net/th/id/OIP.np0WriQO__Bu8l_7_0TcUQHaFj?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Soya Aachari Chaap',
      price: 399,
      image: 'https://tse2.mm.bing.net/th/id/OIP.iwvShtMGiDaJWn3xxOL0fwHaE8?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Veg Seekh Kabab',
      price: 399,
      image: 'https://tse1.mm.bing.net/th/id/OIP.nbc5XO5j4JZjziOoQvizKAHaEK?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Tandoori Chicken HALF',
      price: 349,
      image: 'https://tse2.mm.bing.net/th/id/OIP.21xfGQ9jUczQhBfBTgASHwHaEJ?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Tandoori Chicken FULL',
      price: 499,
      image: 'https://tse2.mm.bing.net/th/id/OIP.21xfGQ9jUczQhBfBTgASHwHaEJ?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Afgani Chicken HALF',
      price: 399,
      image: 'https://tse4.mm.bing.net/th/id/OIP.Y3M5DZNDajzOmdNQq7rucwHaHa?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Afgani Chicken FULL ',
      price: 549,
      image: 'https://tse4.mm.bing.net/th/id/OIP.Y3M5DZNDajzOmdNQq7rucwHaHa?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Chiken Malai Tikka HALF',
      price: 399,
      image: 'https://tse4.mm.bing.net/th/id/OIP.ln45nTK70Lkth2x6vIWRRAHaHa?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Chicken Malai Tikka FULL',
      price: 549,
      image: 'https://tse4.mm.bing.net/th/id/OIP.ln45nTK70Lkth2x6vIWRRAHaHa?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Fish Tikka',
      price: 549,
      image: 'https://tse4.mm.bing.net/th/id/OIP.hIvaguKnUiK9K3EAtMjLMgHaEK?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Chicken Seekh Kabbab ',
      price: 399,
      image: 'https://tse1.mm.bing.net/th/id/OIP.HGQwf1Ny2N34IanWkVfc7wHaEK?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Mutton Seekh Kabab',
      price: 549,
      image: 'https://tse2.mm.bing.net/th/id/OIP.QNBmxZfuT3_gNMI3Ze2IswHaEL?pid=Api&P=0&h=180',
      category: 'Tandoori'
    },       {
      id: 1,
      name: 'Tomato Basil Soup',
      price: 249,
      image: 'https://tse4.mm.bing.net/th/id/OIP.rmRv-vkAihQSeLn1cu3cawHaJ3?pid=Api&P=0&h=180',
      category: 'Soup'
    }, 
          {
      id: 1,
      name: 'Veg Hot and Sour Soup',
      price: 249,
      image: 'https://tse3.mm.bing.net/th/id/OIP.1Xk-Y16LpfHztGvBZdcltwHaE8?pid=Api&P=0&h=180',
      category: 'Soup'
    },       {
      id: 1,
      name: 'Veg Soup ',
      price: 249,
      image: 'https://tse3.mm.bing.net/th/id/OIP.x8AI2e7kqToZ0BjSpTQt8gHaJQ?pid=Api&P=0&h=180',
      category: 'Soup'
    },       {
      id: 1,
      name: 'Sweet Corn Soup',
      price: 249,
      image: 'https://tse2.mm.bing.net/th/id/OIP.N48sbQSh3iVKVrTMctCQ4QHaJQ?pid=Api&P=0&h=180',
      category: 'Soup'
    },       {
      id: 1,
      name: 'Manchow Soup',
      price: 249,
      image: 'https://tse3.mm.bing.net/th/id/OIP.3sW0XIIE9_Q9kg8xNhzGhwHaE8?pid=Api&P=0&h=180',
      category: 'Soup'
    },       {
      id: 1,
      name: 'Lemon Coriander Soup',
      price: 249,
      image: 'https://tse3.mm.bing.net/th/id/OIP.hl4vevxCvIizJIICpB0zaQHaE7?pid=Api&P=0&h=180',
      category: 'Soup'
    },       {
      id: 1,
      name: 'Chicken Soup',
      price: 299,
      image: 'https://tse4.mm.bing.net/th/id/OIP.YBPQgHYo0blhl-Y_cs37qQHaE7?pid=Api&P=0&h=180',
      category: 'Soup'
    },       {
      id: 1,
      name: 'Water',
      price: 29,
      image: 'https://tse1.mm.bing.net/th/id/OIP.BiHcGWnf6nPVMGgCedZpeQHaE7?pid=Api&P=0&h=180',
      category: 'Drink'
    },     
    
     {
      id: 1,
      name: 'Soda',
      price: 29,
      image: 'https://tse1.mm.bing.net/th/id/OIP.jjjZ2nF0k-2DhYYg3CxSkgHaE8?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Coke',
      price: 59,
      image: 'https://tse2.mm.bing.net/th/id/OIP.tw52R0z4LJvlVMe2QKyD9wHaDa?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Nimboo Pani',
      price: 59,
      image: 'https://tse3.mm.bing.net/th/id/OIP.bBo7VyhhnE7nwESa6nQp3gHaLO?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Lemon Soda',
      price: 79,
      image: 'https://tse3.mm.bing.net/th/id/OIP.B7WoRsKVYvZYCrNYhqYgSQHaHa?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Cold Coffee',
      price: 99,
      image: 'https://tse1.mm.bing.net/th/id/OIP.HFt6aACmmt-oQTh6LMgxSQHaHa?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Chocolake Milk Shake',
      price: 99,
      image: 'https://tse4.mm.bing.net/th/id/OIP.BPtJ3H-EA66VtxBVotP7QgHaKy?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Kit-Kat Shake',
      price: 99,
      image: 'https://tse4.mm.bing.net/th/id/OIP.d6w59u6u_KwdN6KCYNmQbQHaFP?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Banana Shake',
      price: 99,
      image: 'https://tse2.mm.bing.net/th/id/OIP.D50bapx8a6i8pCp3MMRBnQHaHa?pid=Api&P=0&h=180',
      category: 'Drink'
    },        {
      id: 1,
      name: 'Mango Shake',
      price: 99,
      image: 'https://tse4.mm.bing.net/th/id/OIP.18rJlRYjWim6J44-2mU0vgHaE8?pid=Api&P=0&h=180',
      category: 'Drink'
    },    
          {
      id: 1,
      name: 'Oreo Shake',
      price: 99,
      image: 'https://tse1.mm.bing.net/th/id/OIP.SPqEj7WF3lUNYJjtAW-1dAHaLH?pid=Api&P=0&h=180',
      category: 'Drink'
    },           {
      id: 1,
      name: 'Butter Milk Shake',
      price: 99,
      image: 'https://tse1.mm.bing.net/th/id/OIP.nUDZOqORERfDQcXOaE-UVAHaLH?pid=Api&P=0&h=180',
      category: 'Drink'
    },           {
      id: 1,
      name: 'Tawa Roti',
      price: 29,
      image: 'https://tse4.mm.bing.net/th/id/OIP.ruD8GXc4gcXRPg8CvuZmwwHaF-?pid=Api&P=0&h=180',
      category: 'Roti'
    },   
             {
      id: 1,
      name: 'Tandoori Roti',
      price: 49,
      image: 'https://tse3.mm.bing.net/th/id/OIP.6CQuC0Koi5HdF_-Thny55AHaHa?pid=Api&P=0&h=180',
      category: 'Roti'
    },          {
      id: 1,
      name: 'Missi Roti',
      price: 99,
      image: 'https://tse4.mm.bing.net/th/id/OIP.PPMvVeiHtRygZzmmsIXfGwHaE8?pid=Api&P=0&h=180',
      category: 'Roti'
    },          {
      id: 1,
      name: 'Plain Naan',
      price: 59,
      image: 'https://tse4.mm.bing.net/th/id/OIP.HRFSW5gmLUKEDXx_d4dxswHaHa?pid=Api&P=0&h=180',
      category: 'Roti'
    },          {
      id: 1,
      name: 'Butter naan',
      price: 79,
      image: 'https://tse4.mm.bing.net/th/id/OIP.X138AaCMhcJMz_oSpVMkYQHaHa?pid=Api&P=0&h=180',
      category: 'Roti'
    },          {
      id: 1,
      name: 'Garlic Naan',
      price: 99,
      image: 'https://tse2.mm.bing.net/th/id/OIP.CPLhAVF8Ze3ktj9qWEogGgHaHa?pid=Api&P=0&h=180',
      category: 'Roti'
    },          {
      id: 1,
      name: 'Laccha Parantha',
      price: 99,
      image: 'https://tse3.mm.bing.net/th/id/OIP.kA1B3cOO0CO95SzF_U_4mAHaJ4?pid=Api&P=0&h=180',
      category: 'Roti'
    },          {
      id: 1,
      name: 'Stuffed Parantha',
      price: 99,
      image: 'https://tse1.mm.bing.net/th/id/OIP.CWJOk4-bxZFYfPno_5l2qAHaEK?pid=Api&P=0&h=180',
      category: 'Roti'
    },          {
      id: 1,
      name: 'Plain Rice',
      price: 179,
      image: 'https://tse4.mm.bing.net/th/id/OIP.RPHqs0ERTlIZ1T9xp_PGqAHaEU?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },            {
      id: 1,
      name: 'Jeera Rice',
      price: 199,
      image: 'https://tse1.mm.bing.net/th/id/OIP.nTbfwL4yhdkF69ri_cVyIgHaHa?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Veg Pulao',
      price: 199,
      image: 'https://tse1.mm.bing.net/th/id/OIP.6xVYFrI3n4mlqTIfzPrT4AHaFx?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Matar Pulao',
      price: 199,
      image: 'https://tse2.mm.bing.net/th/id/OIP.syHl95uoyH_T83RpJjhhpwHaEK?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Paneer Pulao',
      price: 199,
      image: 'https://tse3.mm.bing.net/th/id/OIP.jt_Z51XOpS3j751yOj120gHaFj?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Veg Biryani',
      price: 299,
      image: 'https://tse1.mm.bing.net/th/id/OIP.9Ukx4bH1XJkL2KWy9ffn3gHaFj?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Chicken Biryani',
      price: 399,
      image: 'https://tse4.mm.bing.net/th/id/OIP.r6T2zRnyrrP8LdtOEaGVowHaGl?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Veg Fried Rice',
      price: 249,
      image: 'https://tse1.mm.bing.net/th/id/OIP.4wrRVc6j3A9vtrOafulXigHaFM?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Egg Fried Rice',
      price: 319,
      image: 'https://tse3.mm.bing.net/th/id/OIP.jVd6yxJcn_zvFdsroj65aQHaHa?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Chicken Fried Rice',
      price: 399,
      image: 'https://tse3.mm.bing.net/th/id/OIP.jRFFiLKhD06NLB3fjOXpUQHaE8?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Kumaoni Raita',
      price: 129,
      image: 'https://tse1.mm.bing.net/th/id/OIP.CZAXGxRUrMs6dP1RvI0dbQHaGO?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Boondi Raita',
      price: 129,
      image: 'https://tse4.mm.bing.net/th/id/OIP.vTo-pf5o9LL13jD2XxD61wHaHa?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Mix Veg Raita',
      price: 129,
      image: 'https://tse3.mm.bing.net/th/id/OIP.JYHO40WGbeJuwjyqm8qJfgHaEL?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Aloo Raita',
      price: 129,
      image: 'https://tse3.mm.bing.net/th/id/OIP.yfBmw2ij4fjb-vnYo_cbRwHaF-?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Pineapple Raita',
      price: 149,
      image: 'https://tse4.mm.bing.net/th/id/OIP.TUphlNE7CRimGcj91FHA2AHaD8?pid=Api&P=0&h=180',
      category: 'Rice & Raita'
    },          {
      id: 1,
      name: 'Ice Cream',
      price: 99,
      image: 'https://tse3.mm.bing.net/th/id/OIP.rbKvKj9y8DJOUkhXl0wLAgHaHa?pid=Api&P=0&h=180',
      category: 'Desert'
    },        
 {
      id: 1,
      name: 'Gulab Jamun',
      price: 129,
      image: 'https://tse2.mm.bing.net/th/id/OIP.XbuQ_OWhAxJM_5CN5TwdpwHaHa?pid=Api&P=0&h=180',
      category: 'Desert'
    },        
 {
      id: 1,
      name: 'Fruit Custard',
      price: 179,
      image: 'https://tse1.mm.bing.net/th/id/OIP.c3HfPhDhKvk8_uVAITtryQHaGB?pid=Api&P=0&h=180',
      category: 'Desert'
    },        
 {
      id: 1,
      name: 'Kheer',
      price: 159,
      image: 'https://tse2.mm.bing.net/th/id/OIP.D8UDngGoVJSNlBJiV1bmrAHaE8?pid=Api&P=0&h=180',
      category: 'Desert'
    },        
 {
      id: 1,
      name: 'Sooji Ka Halwa',
      price: 129,
      image: 'https://tse3.mm.bing.net/th/id/OIP.X6AV0mACH5OOLQ1MWBUY7wHaLJ?pid=Api&P=0&h=180',
      category: 'Desert'
    },        
 {
      id: 1,
      name: 'Gajar KA Halwa',
      price: 179,
      image: 'https://tse3.mm.bing.net/th/id/OIP.7giLk-v50ktVbnjv4mpGYgHaE9?pid=Api&P=0&h=180',
      category: 'Desert'
    },        
  

  ];

  // Get unique categories and add "All" at the beginning
  const categories = ['All', ...new Set(menuItems.map(item => item.category))];

  // Filter menu items based on active category and search term
  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Cart functions
  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  // Handle category click
  const handleCategoryClick = (category) => {
    setActiveCategory(category);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="menu-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            {/* Restaurant Name */}
            <div className="nav-brand">
              <h1 className="restaurant-name">
                Nature Sprint Resort's Menu
              </h1>
            </div>
            
            
          </div>
          
        </div>
      </nav>

      {/* Menu Section */}
      <div className={`menu-container ${isCartOpen ? 'blur-background' : ''}`}>
        {/* Search Bar */}
        <div className="search-container">
          <div className="search-bar">
            <div className="search-icon">
              <svg className="search-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search for dishes, items..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="search-input"
            />
            {searchTerm && (
              <button className="clear-search-btn" onClick={handleClearSearch}>
                <svg className="clear-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Results Info */}
        {searchTerm && (
          <div className="search-results-info">
            <p>
              Showing {filteredItems.length} results for "<strong>{searchTerm}</strong>"
              {activeCategory !== 'All' && ` in ${activeCategory}`}
            </p>
          </div>
        )}

        {/* Menu Items Grid */}
        <div className="menu-grid">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="menu-card"
            >
              {/* Image Container */}
              <div className="card-image-container">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-image"
                />
                {/* Category Badge */}
               
              </div>

              {/* Content */}
              <div className="card-content">
                <div className="card-header">
                  <h3 className="item-name">{item.name}</h3>
                </div>
                
                <div className="card-footer">
                  <div className="price-section">
                    <span className="item-price">₹{formatPrice(item.price)}</span>
                  </div>
                  
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show message when no items found */}
        {filteredItems.length === 0 && (
          <div className="no-items-message">
            <div className="no-items-icon">🔍</div>
            <p>
              {searchTerm 
                ? `No items found for "${searchTerm}"${activeCategory !== 'All' ? ` in ${activeCategory}` : ''}`
                : `No items found in ${activeCategory} category.`
              }
            </p>
            {searchTerm && (
              <button className="clear-search-message-btn" onClick={handleClearSearch}>
                Clear Search
              </button>
            )}
          </div>
        )}

        {/* Load More Button - Only show if there are items and no active search */}
        {filteredItems.length > 0 && !searchTerm && (
          <div className="load-more-container">
            <button className="load-more-btn">
              Load More Items
            </button>
          </div>
        )}
      </div>

      {/* Cart Sidebar - Only show when isCartOpen is true */}
      {isCartOpen && (
        <>
          {/* Overlay - Clicking anywhere on overlay closes cart */}
          <div className="cart-overlay" onClick={closeCart}></div>
          
          {/* Cart Sidebar */}
          <div className="cart-sidebar">
            <div className="cart-header">
              <h3>Your Cart ({getTotalItems()})</h3>
              <button className="close-cart-btn" onClick={closeCart}>
                <svg className="close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-cart-icon">🛒</div>
                  <p>Your cart is empty</p>
                  <p className="empty-cart-text">Add some delicious items to get started!</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <span className="cart-item-name">{item.name}</span>
                      <span className="cart-item-price">₹{formatPrice((item.price * item.quantity).toFixed(2))}</span>
                    </div>
                    <div className="cart-item-controls">
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="quantity">{item.quantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item.id)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total: ₹{formatPrice(getTotalPrice())}</span>
                </div>
                <button className="checkout-btn" onClick={() => window.location.href = '/thanks'}>
                  Proceed to Checkout
                  
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3 className="footer-title">🏞️ Nature Sprint Resort</h3>
              <p className="footer-text">Serving delicious food with love and authenticity .</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Aliado All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MenuPage;