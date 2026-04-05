import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

interface FloatingButtonProps {
    nickname: string;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({ nickname }) => {
    return (
        <TouchableOpacity
            activeOpacity={0.8}
            className="absolute bottom-12 right-6 bg-[#ff33ff] w-28 h-28 rounded-full justify-center items-center shadow-xl shadow-black"
        >
            <Text className="text-gray-900 font-bold text-base">{nickname}</Text>
        </TouchableOpacity>
    );
};

export default FloatingButton;