import React from 'react';
import { Text, View } from 'react-native';
import { styles } from './StarRatingStyle';

interface StarRatingProps {
    rating: number;
    max?: number;
}

const StarRating: React.FC<StarRatingProps> = ({rating, max = 5}) => {
    const stars = Array.from({length: max}, (_, index) => (index < rating ? '★' : '☆'));
  return (
    <View style={styles.container}>
        {stars.map((star, index) => (
            <Text key={index} style={star === '★' ? styles.starFilled : styles.starEmpty}>
                {star}
            </Text>
        ))}
    </View>
  );
}

export default StarRating;