import {
    Animated,
    Button,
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
    const slideTop = useAnimatedValue(-300);
    const slideBottom = useAnimatedValue(300);
    const slideLeft = useAnimatedValue(-300);
    const slideRight = useAnimatedValue(300);

    const SlideTop = () => {
        Animated.timing(slideTop, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
        }).start();
    };
    const SlideBottom = () => {
        Animated.timing(slideBottom, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
        }).start();
    };
    const SlideLeft = () => {
        Animated.timing(slideLeft, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
        }).start();
    };
    const SlideRight = () => {
        Animated.timing(slideRight, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
        }).start();
    };

    useEffect(() => {
        SlideTop();
        SlideBottom();
        SlideRight();
        SlideLeft();
    }, []);

    const { width, height } = useWindowDimensions();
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
            <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
                {/* Top Bar */}
                <Animated.View style={{ flexDirection: 'row', width: '95%', marginVertical: 30, justifyContent: 'space-between' }}>
                    <Text style={[styles.title, { fontSize }]}>Overview</Text>
                    <Switch
                        trackColor={{ false: '#767577', true: '#B10808' }}
                        thumbColor={isDark ? '#42423fff' : '#f4f3f4'}
                        ios_backgroundColor="#3e3e3e"
                        onValueChange={toggleSwitch}
                        value={isDark}
                    />
                </Animated.View>

                {/* Welcome Section */}
                <Animated.View style={[styles.fadingContainer, { translateY: slideTop, height: 100, justifyContent: 'center' }]}>
                    <Text style={[styles.heading, { fontSize: isTablet ? 32 : 28 }]}>{t('welcome')} Wishal Hyder</Text>
                    <Text style={[styles.title, { fontSize }]}>{format(new Date(), "yyyy-MM-dd")}</Text>
                    <Button title={t('change_lang')} onPress={switchLanguage} />
                </Animated.View>

                {/* Cards Section */}
                <View style={[styles.cardsContainer, isTablet && styles.gridLayout]}>
                    <Animated.View style={[styles.Card, { translateX: slideLeft }]}>
                        <Text style={[styles.title, { fontSize }]}>Inflows</Text>
                        <Text style={styles.subText}>PKR 100,000</Text>
                    </Animated.View>

                    <Animated.View style={[styles.Card, { translateX: slideRight }]}>
                        <Text style={[styles.title, { fontSize }]}>Outflows</Text>
                        <Text style={styles.subText}>PKR 60,000</Text>
                    </Animated.View>

                    {/* Add more cards */}
                    <Animated.View style={[styles.Card, { translateX: slideLeft }]}>
                        <Text style={styles.title}>Inflows</Text>
                        <Text style={styles.subText}>PKR 100,000</Text>
                    </Animated.View>

                    <Animated.View style={[styles.Card, { translateX: slideRight }]}>
                        <Text style={styles.title}>Inflows</Text>
                        <Text style={styles.subText}>PKR 100,000</Text>
                    </Animated.View>

                    <Animated.View style={[styles.Card, { translateX: slideLeft }]}>
                        <Text style={styles.title}>Inflows</Text>
                        <Text style={styles.subText}>PKR 100,000</Text>
                    </Animated.View>
                </View>

                {/* Bottom Menu */}
                <Animated.View style={[{
                    translateY: slideBottom,
                    flexDirection: 'row',
                    marginTop: 40,
                    justifyContent: 'space-between',
                    width: '89%'
                }]}>
                    <Text style={styles.title}>FAQs</Text>
                    <Text style={styles.title}>Call us</Text>
                    <Text style={styles.title}>Complaints</Text>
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
        width: '45%',
        margin: 10,
        elevation: 6,
        borderRadius: 8,
    },
    cardsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        width: '100%',
    },
    gridLayout: {
        justifyContent: 'space-evenly',
    },
});
