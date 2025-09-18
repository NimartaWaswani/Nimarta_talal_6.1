import {
    Animated,
    Button,
    Image,
    StyleSheet,
    Switch,
    Text,
    View,
    useAnimatedValue,
    useWindowDimensions,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import './locales/i18n';
import { useTranslation } from 'react-i18next';

const DashboardScreen = () => {

    const { width, height } = useWindowDimensions();
    console.log(width);
    const isTablet = width > 600;
    const isLandscape = width > height;

    const [isDark, setIsEnabled] = useState(false);
    const toggleSwitch = () => setIsEnabled(prev => !prev);

    const themeStyles = {
        backgroundColor: isDark ? '#111' : isLandscape ? '#e6f2ff' : '#fff',
        color: isDark ? '#fff' : '#000',
    };

    const { t, i18n } = useTranslation();
    const switchLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ur' : 'en';
        i18n.changeLanguage(newLang);
    };

    const fontSize = isTablet ? 18 : 15;

    return (
        <SafeAreaProvider>
            <SafeAreaView style={[styles.container, isTablet && styles.tableLayout, { backgroundColor: themeStyles.backgroundColor }]}>
                {/* Cards Section */}
                <View style={[styles.cardsContainer, { width: isTablet ? '45%' : '90%' }]}>
                        <Image
                                source={{ uri: 'https://www.uwsp.edu/wp-content/uploads/2023/09/Young-Zack.jpg' }}
                                style={styles.image}
                                resizeMode="cover" // optional: 'contain', 'stretch', etc.
                              />
                </View>
                <View style={[styles.cardsContainer, { width: isTablet ? '45%' : '90%' }]}>
                    <Animated.View style={[styles.Card, {  }]}>
                        {/* <Text style={[styles.title, { fontSize }]}>Name</Text> */}
                        <Text style={styles.subText}>Name : Wishal</Text>
                    </Animated.View>

                    <Animated.View style={[styles.Card, {  }]}>
                        {/* <Text style={[styles.title, { fontSize }]}>Designation</Text> */}
                        <Text style={styles.subText}>Designation : Frontend Developer</Text>
                    </Animated.View>

                    {/* Add more cards */}
                    {/* <Animated.View style={[styles.Card, { }]}>
                        <Text style={styles.title}>Inflows</Text>
                        <Text style={styles.subText}>PKR 100,000</Text>
                    </Animated.View> */}
                </View>

                {/* Bottom Menu */}
                <Animated.View style={[{
                    
                    flexDirection: 'row',
                    marginTop: 40,
                    justifyContent: 'space-between',
                    width: '89%'
                }]}>
                </Animated.View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};

export default DashboardScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        
        alignItems: 'center',
    },
    tableLayout: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    heading: {
        fontWeight: '700',
        color: '#B10808',
        textAlign: 'center'
    },
    title: {
        fontSize: 17,
        fontWeight: '500',
        color: '#B10808',
        textAlign: 'center'
    },
    subText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#B10808',
        textAlign: 'center'
    },
    fadingContainer: {
        alignItems: 'center',
        width: '95%',
    },
    Card: {
        backgroundColor: '#f9e6e6',
        paddingVertical: 20,
        paddingHorizontal: 20,
        width: '95%',
        margin: 10,
        elevation: 6,
        borderRadius: 8,
    },
    cardsContainer: {
        // flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        // width: '90%',
        // width: '45%',
        // borderColor: '#ddd',
        // borderWidth: 1,
        // elevation: 6,
        backgroundColor: '#ddd',
        padding: 20,
        margin: 10
    },
    gridLayout: {
        justifyContent: 'space-evenly',
    },
    image: { width: 300, height: 300, borderRadius: 10 },
});
