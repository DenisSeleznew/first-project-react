import moment from 'moment';
import 'moment-precise-range';

export const getTodayDate = date => {
	return moment(date).format('L');
};
