import { View, Text, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../../../components/Header/Header'
import { styles } from './FavouriteScreenStyles'
import { useEffect } from 'react'
import { fetchUsers } from '../../../redux/userSlice'
import { useDispatch, useSelector } from 'react-redux'

const FavouriteScreen = () => {
  const dispatch = useDispatch();
  
  // Pull data seamlessly from the Redux store
  const { data, loading, error } = useSelector((state) => state.usersStore);

  useEffect(() => {
    dispatch(fetchUsers()); // Fire the Axios api middleware call when page loads
  }, [dispatch]);

  // Handle Loading Design state
  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  // Handle Error Design state
  if (error) {
    return <Text >Error: {JSON.stringify(error)}</Text>;
  }
  console.log("data...",data);
  

  return (
    <SafeAreaView style={{flex:1}}>
       
          <Header title={'User'} subTitle={'Favourite Lists'}/>
          <View style={{justifyContent:'center',flex:1}}>
            <Text style={styles.title}>Favourite</Text>
          </View>
   </SafeAreaView>
  )
}

export default FavouriteScreen