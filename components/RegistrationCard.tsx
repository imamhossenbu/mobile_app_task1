import React from 'react';
import { Text, View } from 'react-native';

interface RegistrationCardProps {
    regNo: string;
}

const RegistrationCard: React.FC<RegistrationCardProps> = ({ regNo }) => {
    return (
        <View className="flex-1 justify-center items-center">
            <View
                className="bg-[#ffbf00] py-10 px-16 items-center justify-center shadow-md"
                style={{
                    borderTopLeftRadius: 60,
                    borderBottomRightRadius: 60,
                    borderTopRightRadius: 15,
                    borderBottomLeftRadius: 15
                }}
            >
                <Text className="text-gray-900 font-bold text-lg tracking-widest">{regNo}</Text>
            </View>
        </View>
    );
};

export default RegistrationCard;