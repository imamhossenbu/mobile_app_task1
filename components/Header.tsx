import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface HeaderProps {
    date: string;
}

const Header: React.FC<HeaderProps> = ({ date }) => {
    return (
        <View className="bg-[#00f9a5] h-16 flex-row items-center justify-center px-4">
            <TouchableOpacity className="absolute left-4">
                <Text className="text-2xl text-gray-800">←</Text>
            </TouchableOpacity>
            <Text className="text-lg font-bold text-gray-800">{date}</Text>
        </View>
    );
};

export default Header;