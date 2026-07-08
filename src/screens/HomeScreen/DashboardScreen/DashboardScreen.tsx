import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import React, { useEffect, useState } from 'react';
import { styles } from './DashboardScreenStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import { images } from '../../../assets';
import Header from '../../../components/Header/Header';
import axios from 'axios';

const DashboardScreen = () => {
  const [EventsData, setEventData]: any = useState('');
  //   const DataSong = [
  //   {
  //     id: 1,
  //     title: 'ADICTIO:Berlin Festival',
  //     subTitle:'24.05.2022-23.06.2022',
  //     country:'Germany'
  //   },
  //   {
  //     id: 2,
  //     title: 'BACHATA:Open Level',
  //      subTitle:'2.01.2022-17.02.2022',
  //      country:'Berlin'
  //   },
  //   {
  //     id: 3,
  //     title: 'ADICTIO:Berlin Festival',
  //     subTitle:'24.05.2022-23.06.2022',
  //     country:'Germany'
  //   },
  //   {
  //     id: 4,
  //     title: 'BACHATA:Open Level',
  //      subTitle:'2.01.2022-17.02.2022',
  //      country:'Berlin'
  //   },
  //   {
  //     id: 5,
  //     title: 'ADICTIO:Berlin Festival',
  //     subTitle:'24.05.2022-23.06.2022',
  //     country:'Germany'
  //   },
  //   {
  //     id: 6,
  //     title: 'BACHATA:Open Level',
  //      subTitle:'2.01.2022-17.02.2022',
  //      country:'Berlin'
  //   },
  //   {
  //     id: 7,
  //     title: 'ADICTIO:Berlin Festival',
  //     subTitle:'24.05.2022-23.06.2022',
  //     country:'aGermany'
  //   },
  //   {
  //     id: 8,
  //     title: 'BACHATA:Open Level',
  //      subTitle:'2.01.2022-17.02.2022',
  //      country:'Berlin'
  //   },

  // ];
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const response = await axios.post(
        'https://techeruditestaging.com/projects/plie-api/public/api/events-listing',
      );
      const data = response?.data?.data?.events;

      if (data) {
        const modifiredData = data.map((i: any) => ({
          ...i,
          isFav: false,
        }));
        console.log('modifiredData', modifiredData);

        setEventData(modifiredData);
      }
    } catch (error) {
      console.log('errorgetData', error);
    }
  };

  const toggleFavorite = (id: number) => {
    setEventData((prev: any) =>
      prev.map((i: any) =>
        i.event_date_id == id ? { ...i, isFav: !i.isFav } : i,
      ),
    );
    
  };

  const renderDataSong = ({ item }: any) => {
    return (
      <View style={styles.flatContainer}>
        <View style={styles.row}>
          <Image
            source={images.img1}
            style={styles.leftimgIcon}
            resizeMode="contain"
          />
          <View style={styles.colss2}>
            <Text style={styles.title}>{item.event_name}</Text>
            <Text style={styles.subTitle}> {item.readable_from_date}</Text>
          </View>
        </View>

        <View style={styles.cols}>
          <TouchableOpacity onPress={() => {}}>
            <Image
              source={images.arrowRight}
              style={styles.arrowIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.counTitle}>{item.city}</Text>
          <View style={styles.row1}>
            <TouchableOpacity onPress={() => {}}>
              <Image
                source={images.arrow}
                style={styles.shareIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                toggleFavorite(item.event_date_id);
              }}
            >
              <Image
                source={item.isFav ? images.heartFIll : images.heart}
                style={styles.arrowIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.mainConatiner}>
      <Header title={'User'} subTitle={'Are you ready to dance?'} />

      <View>
        <FlatList
          data={EventsData}
          renderItem={renderDataSong}
          keyExtractor={(item: any) => item.id}
          showsVerticalScrollIndicator={false}
        />
      </View>
      {/* </View> */}
    </SafeAreaView>
  );
};

export default DashboardScreen;
