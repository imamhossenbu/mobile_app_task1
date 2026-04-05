import React from 'react';
import { Text, View } from 'react-native';

interface InfoRowProps {
    roll: string;
    bloodGroup: string;
    district: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ roll, bloodGroup, district }) => {
    return (
        <View className="flex-row h-24">
            <View className="flex-[2] bg-[#ff4d4d] justify-center items-center">
                <Text className="text-gray-900 font-semibold">{roll}</Text>
            </View>
            <View className="flex-1 bg-[#00b341] justify-center items-center border-l border-r border-black/10">
                <Text className="text-gray-900 font-semibold">{bloodGroup}</Text>
            </View>
            <View className="flex-1 bg-[#0099ff] justify-center items-center">
                <Text className="text-gray-900 font-semibold">{district}</Text>
            </View>
        </View>
    );
};

export default InfoRow;