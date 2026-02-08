import './App.css';
import { getTodayDate } from './components/date';
import { renderingHTML } from './components/pageRendering';

function App() {
	const dateString = getTodayDate();
	return renderingHTML(dateString);
}

export default App;
