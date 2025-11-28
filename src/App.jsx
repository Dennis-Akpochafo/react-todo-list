import './App.css';
import { useState, useEffect } from 'react';
import TodoList from './components/TodoList.jsx';
import List from './components/List.jsx';


	// local storage state
	const STORAGE_KEY = 'myTodos';

function App() {
	// Getting Data from local storage base on initail renders
		const initialTodos = () => {
			const savedTodos = localStorage.getItem(STORAGE_KEY);
			
	// checking if there is saved Todos if not return empty array
			return savedTodos ?
			JSON.parse(savedTodos) : []
		}

		
	// state for list of items todo
	const [todos, setTodos] = useState(initialTodos);


		useEffect(() => {
				localStorage.setItem(STORAGE_KEY,
					JSON.stringify(todos)
				)
			}, [todos]);
	

	// state for delete items
	const [itemRemovedmessage, setItemRemovedMessage] = useState('')

	// state for text box
	const [inputvalue, setInputValue] = useState('');

	// // state for list of items todo
	// const [todos, setTodos] = useState(initialTodos);

	// State for error message
	const [errMessage, setErrMessage] = useState('')

	// State for message for list added successful
	const [itemAdded, setItemAdded] = useState('')

	// function to add item
	const handleAddTodo = (newItem) => {

		if (todos.length >= 5) {
			alert(
				'You can only add up to 5 items. Please delete an item from the added list before adding another.'
			);
			return;
		}

		if(inputvalue.trim() === '') {
			setErrMessage('Cannot add empty list!')
			setTimeout(() =>{
				setErrMessage('');
			},1500)
			return;
		} 
		
			const newTodoItem = {
				id: Date.now(),
				text: newItem
			}
			setTodos(prevTodos =>[...prevTodos, newTodoItem])
			setTodos([...todos, setTodos])
			setTodos([...todos, inputvalue]);
			setItemAdded('Your item is added successfully😍')

			setTimeout(() =>{
				setItemAdded('')
			},1500)
			setInputValue('');
			

	};

	const deleteTodo = (targetIndex) =>{
		const newTodos = todos.filter((_, currentIndex) => currentIndex !== targetIndex)
		setTodos(newTodos);
		setItemRemovedMessage('Item removed successfully')

		setTimeout(() =>{
			setItemRemovedMessage('')
		},1500)
	}
	return (
		<>	
			{itemRemovedmessage && (<p className='errMessage'>{itemRemovedmessage}</p>)}
			{errMessage && (<p className='errMessage'>{errMessage}</p>)}
			{itemAdded && (<p className='successful'>{itemAdded}</p>)}
			<TodoList react="My Todo List" />
			<input
				type="text"
				placeholder="Enter Todo"
				value={inputvalue}
				onChange={(event) => {
					setInputValue(event.target.value);
				}}
				onKeyDown={(event) => {
					if (event.key === 'Enter') {
						handleAddTodo();
					}
				}}
			/>
			<div>
				<button className='sendBtn' onClick={handleAddTodo}>Send ▶</button>
			</div>

			<div className="added-list">
				<h3>Added Todo</h3>
				{todos.map((todo, index) => (
					<div key={index} className="list-items">
						{todo}
						<button className="remove" onClick={() =>{deleteTodo(index)}}>X</button>
					</div>
				))}
			</div>
		</>
	);
}

export default App;
