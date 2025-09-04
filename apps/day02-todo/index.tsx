"use client"

import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Check, Trash2, DollarSign, PieChart, List, Calculator } from 'lucide-react';

const TodoExpenseApp = () => {
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [activeTab, setActiveTab] = useState('motto');
  const [data, setData] = useState<any>({});

  // 오늘 날짜의 데이터 가져오기
  const getTodayData = () => {
    return data[currentDate] || {
      dailyMotto: '',
      todos: {
        consume: [],
        study: [],
        work: [],
        meal: [],
        exercise: [],
        others: []
      },
      timeBasedTodos: {
        morning: [],
        afternoon: [],
        evening: []
      },
      expenses: []
    };
  };

  // 데이터 업데이트
  const updateData = (newData: any) => {
    setData((prev: any) => ({
      ...prev,
      [currentDate]: newData
    }));
  };

  // 어제 날짜 계산
  const getYesterdayDate = () => {
    const yesterday = new Date(currentDate);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString().split('T')[0];
  };

  // 어제 데이터 가져오기
  const getYesterdayData = () => {
    const yesterdayDate = getYesterdayDate();
    return data[yesterdayDate] || null;
  };

  // 키워드로 카테고리 자동 분류
  const categorizeByKeyword = (text: string) => {
    const keywords = {
      consume: ['쇼핑', '구매', '사기', '주문', '배송', '온라인몰', '마트'],
      study: ['공부', '학습', '독서', '책', '강의', '수업', '시험', '과제', '읽기', '연습'],
      work: ['업무', '회의', '미팅', '프로젝트', '업무', '일', '메일', '보고서', '개발'],
      meal: ['아침', '점심', '저녁', '식사', '요리', '밥', '음식', '먹기', '식단'],
      exercise: ['운동', '헬스', '조깅', '러닝', '산책', '요가', '필라테스', '스트레칭', '피트니스'],
      others: []
    };

    const textLower = text.toLowerCase();
    
    for (const [category, keywordList] of Object.entries(keywords)) {
      if (keywordList.some(keyword => textLower.includes(keyword))) {
        return category;
      }
    }
    
    return 'others'; // 기본 카테고리
  };

  // 오늘의 다짐 업데이트
  const updateDailyMotto = (motto: string) => {
    const todayData = getTodayData();
    const updatedData = {
      ...todayData,
      dailyMotto: motto
    };
    updateData(updatedData);
  };

  // 시간대별 Todo 추가
  const addTimeTodo = (timeSlot: string, text: string) => {
    if (!text.trim()) return;
    
    const todayData = getTodayData();
    const sharedId = Date.now(); // 같은 ID 사용
    const newTodo = {
      id: sharedId,
      text: text.trim(),
      completed: false
    };
    
    // 키워드 기반으로 카테고리 자동 분류
    const category = categorizeByKeyword(text);
    const categoryTodo = { ...newTodo }; // 같은 ID와 객체 사용
    
    const updatedData = {
      ...todayData,
      timeBasedTodos: {
        ...todayData.timeBasedTodos,
        [timeSlot]: [...todayData.timeBasedTodos[timeSlot], newTodo]
      },
      todos: {
        ...todayData.todos,
        [category]: [...todayData.todos[category], categoryTodo]
      }
    };
    
    updateData(updatedData);
  };

  // 시간대별 Todo 토글
  const toggleTimeTodo = (timeSlot: string, todoId: number) => {
    const todayData = getTodayData();
    
    // 해당 todo의 완료 상태 찾기
    const targetTodo = todayData.timeBasedTodos[timeSlot].find((todo: any) => todo.id === todoId);
    if (!targetTodo) return;
    
    const newCompletedState = !targetTodo.completed;
    
    // 시간대별과 카테고리별 모두 업데이트
    const updatedData = {
      ...todayData,
      timeBasedTodos: {
        ...todayData.timeBasedTodos,
        [timeSlot]: todayData.timeBasedTodos[timeSlot].map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        )
      },
      todos: {
        ...todayData.todos,
        consume: todayData.todos.consume.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        ),
        study: todayData.todos.study.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        ),
        work: todayData.todos.work.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        ),
        meal: todayData.todos.meal.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        ),
        exercise: todayData.todos.exercise.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        ),
        others: todayData.todos.others.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        )
      }
    };
    updateData(updatedData);
  };

  // 시간대별 Todo 삭제
  const deleteTimeTodo = (timeSlot: string, todoId: number) => {
    const todayData = getTodayData();
    const updatedData = {
      ...todayData,
      timeBasedTodos: {
        ...todayData.timeBasedTodos,
        [timeSlot]: todayData.timeBasedTodos[timeSlot].filter((todo: any) => todo.id !== todoId)
      },
      todos: {
        ...todayData.todos,
        consume: todayData.todos.consume.filter((todo: any) => todo.id !== todoId),
        study: todayData.todos.study.filter((todo: any) => todo.id !== todoId),
        work: todayData.todos.work.filter((todo: any) => todo.id !== todoId),
        meal: todayData.todos.meal.filter((todo: any) => todo.id !== todoId),
        exercise: todayData.todos.exercise.filter((todo: any) => todo.id !== todoId),
        others: todayData.todos.others.filter((todo: any) => todo.id !== todoId)
      }
    };
    updateData(updatedData);
  };

  // Todo 추가
  const addTodo = (category: string, text: string) => {
    if (!text.trim()) return;
    
    const todayData = getTodayData();
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false
    };
    
    const updatedData = {
      ...todayData,
      todos: {
        ...todayData.todos,
        [category]: [...todayData.todos[category], newTodo]
      }
    };
    
    updateData(updatedData);
  };

  // Todo 완료/미완료 토글
  const toggleTodo = (category: string, todoId: number) => {
    const todayData = getTodayData();
    
    // 해당 todo의 완료 상태 찾기
    const targetTodo = todayData.todos[category].find((todo: any) => todo.id === todoId);
    if (!targetTodo) return;
    
    const newCompletedState = !targetTodo.completed;
    
    // 카테고리별과 시간대별 모두 업데이트
    const updatedData = {
      ...todayData,
      todos: {
        ...todayData.todos,
        [category]: todayData.todos[category].map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        )
      },
      timeBasedTodos: {
        ...todayData.timeBasedTodos,
        morning: todayData.timeBasedTodos.morning.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        ),
        afternoon: todayData.timeBasedTodos.afternoon.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        ),
        evening: todayData.timeBasedTodos.evening.map((todo: any) =>
          todo.id === todoId ? { ...todo, completed: newCompletedState } : todo
        )
      }
    };
    updateData(updatedData);
  };

  // Todo 삭제
  const deleteTodo = (category: string, todoId: number) => {
    const todayData = getTodayData();
    const updatedData = {
      ...todayData,
      todos: {
        ...todayData.todos,
        [category]: todayData.todos[category].filter((todo: any) => todo.id !== todoId)
      },
      timeBasedTodos: {
        ...todayData.timeBasedTodos,
        morning: todayData.timeBasedTodos.morning.filter((todo: any) => todo.id !== todoId),
        afternoon: todayData.timeBasedTodos.afternoon.filter((todo: any) => todo.id !== todoId),
        evening: todayData.timeBasedTodos.evening.filter((todo: any) => todo.id !== todoId)
      }
    };
    updateData(updatedData);
  };

  // 지출 추가
  const addExpense = (category: string, amount: any, description: string) => {
    if (!amount || amount <= 0) return;
    
    const todayData = getTodayData();
    const newExpense = {
      id: Date.now(),
      category,
      amount: parseInt(amount),
      description: description.trim() || category,
      date: currentDate
    };
    
    const updatedData = {
      ...todayData,
      expenses: [...todayData.expenses, newExpense]
    };
    
    updateData(updatedData);
  };

  // 지출 삭제
  const deleteExpense = (expenseId: number) => {
    const todayData = getTodayData();
    const updatedData = {
      ...todayData,
      expenses: todayData.expenses.filter((expense: any) => expense.id !== expenseId)
    };
    updateData(updatedData);
  };

  // 카테고리별 지출 총액 계산
  const getExpensesByCategory = () => {
    const todayData = getTodayData();
    const categoryTotals: any = {};
    
    todayData.expenses.forEach((expense: any) => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });
    
    return categoryTotals;
  };

  // Todo 카테고리 설정
  const todoCategories = {
    consume: { name: '소비 일정', icon: '🛍️' },
    study: { name: '학습 분량', icon: '📚' },
    work: { name: '업무 내용', icon: '💼' },
    meal: { name: '식단 계획', icon: '🍽️' },
    exercise: { name: '운동 일정', icon: '💪' },
    others: { name: '기타 할 일', icon: '📝' }
  };

  // 시간대 설정
  const timeSlots = {
    morning: { name: '오전', icon: '🌅', time: '06:00-12:00' },
    afternoon: { name: '오후', icon: '☀️', time: '12:00-18:00' },
    evening: { name: '저녁', icon: '🌙', time: '18:00-24:00' }
  };

  // 지출 카테고리
  const expenseCategories = ['식비', '주유비', '카페', '간식', '기타'];

  const DailyMottoSection = () => {
    const todayData = getTodayData();
    const yesterdayData = getYesterdayData();
    const [mottoInput, setMottoInput] = useState(todayData.dailyMotto || '');

    const handleMottoSave = () => {
      updateDailyMotto(mottoInput);
    };

    return (
      <div className="space-y-8">
        {/* 오늘의 다짐 입력 */}
        <div className="bg-white border border-gray-300 shadow-sm p-8 mb-8" style={{borderRadius: '16px'}}>
          <h3 className="font-bold text-black text-xl mb-6 text-center">
            ✨ 오늘의 다짐
          </h3>
          <div className="space-y-4">
            <textarea
              placeholder="오늘은 어떤 마음가짐으로 하루를 시작할까요?"
              value={mottoInput}
              onChange={(e) => setMottoInput(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none text-black"
              style={{borderRadius: '12px'}}
              rows={3}
            />
            <div className="flex justify-center">
              <button
                onClick={handleMottoSave}
                className="bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors font-bold"
                style={{borderRadius: '12px'}}
              >
                다짐 저장하기
              </button>
            </div>
          </div>
        </div>

        {/* 저장된 다짐 표시 */}
        {todayData.dailyMotto && (
          <div className="bg-white border border-gray-300 shadow-sm p-8 mb-8" style={{borderRadius: '16px'}}>
            <div className="text-center">
              <div className="font-semibold text-gray-600 mb-2">💭 오늘의 다짐</div>
              <div className="text-lg font-semibold text-black italic">
                "{todayData.dailyMotto}"
              </div>
            </div>
          </div>
        )}

        {/* 어제의 다짐 */}
        {yesterdayData && yesterdayData.dailyMotto && (
          <div className="bg-gray-50 border border-gray-300 shadow-sm p-8" style={{borderRadius: '16px'}}>
            <div className="text-center">
              <div className="font-semibold text-gray-500 mb-2">📅 어제의 다짐</div>
              <div className="text-gray-600 italic mb-4">
                "{yesterdayData.dailyMotto}"
              </div>
              <button
                onClick={() => setMottoInput(yesterdayData.dailyMotto)}
                className="text-sm bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                오늘도 이어가기
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const TimeBasedTodoSection = () => {
    const [newTimeTodos, setNewTimeTodos] = useState<any>({});
    const todayData = getTodayData();

    const handleAddTimeTodo = (timeSlot: string) => {
      addTimeTodo(timeSlot, newTimeTodos[timeSlot] || '');
      setNewTimeTodos({ ...newTimeTodos, [timeSlot]: '' });
    };

  return (
      <div className="space-y-8">
        {Object.entries(timeSlots).map(([key, config]) => (
          <div key={key} className="bg-white border border-gray-300 shadow-sm p-8 mb-8" style={{borderRadius: '16px'}}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{config.icon}</span>
              <h3 className="font-bold text-black text-lg">{config.name}</h3>
              <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1" style={{borderRadius: '12px'}}>
                {config.time}
              </span>
              <span className="font-semibold text-gray-600">
                ({todayData.timeBasedTodos[key].filter((t: any) => t.completed).length}/{todayData.timeBasedTodos[key].length})
              </span>
            </div>
            
            <div className="flex gap-3 mb-6">
          <input
            type="text"
                placeholder={`${config.name} 일정 추가...`}
                value={newTimeTodos[key] || ''}
                onChange={(e) => setNewTimeTodos({ ...newTimeTodos, [key]: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTimeTodo(key)}
                className="flex-1 px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 text-black"
                style={{borderRadius: '12px'}}
              />
              <button
                onClick={() => handleAddTimeTodo(key)}
                className="bg-black text-white rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center flex-shrink-0"
                style={{width: '48px', height: '48px', minWidth: '48px', minHeight: '48px'}}
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="space-y-3">
              {todayData.timeBasedTodos[key].map((todo: any) => (
                <div key={todo.id} className="flex items-center gap-3 p-4 border border-gray-300" style={{borderRadius: '12px'}}>
                  <button
                    onClick={() => toggleTimeTodo(key, todo.id)}
                    className={`flex-shrink-0 w-6 h-6 border-2 flex items-center justify-center ${
                      todo.completed 
                        ? 'bg-black border-black text-white' 
                        : 'border-gray-300 hover:border-black'
                    }`}
                    style={{borderRadius: '6px'}}
                  >
                    {todo.completed && <Check size={14} />}
                  </button>
                  <span className={`flex-1 text-black ${todo.completed ? 'line-through text-gray-600' : ''}`}>
                    {todo.text}
                  </span>
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded" title="자동 분류됨">
                    {todoCategories[categorizeByKeyword(todo.text) as keyof typeof todoCategories]?.name.replace(' 일정', '').replace(' 계획', '').replace(' 내용', '').replace(' 분량', '')}
                  </span>
                  <button
                    onClick={() => deleteTimeTodo(key, todo.id)}
                    className="text-gray-600 hover:text-black p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const TodoSection = () => {
    const [newTodos, setNewTodos] = useState<any>({});
    const todayData = getTodayData();

    const handleAddTodo = (category: string) => {
      addTodo(category, newTodos[category] || '');
      setNewTodos({ ...newTodos, [category]: '' });
    };

    return (
      <div className="space-y-8">
        {Object.entries(todoCategories).map(([key, config]) => (
          <div key={key} className="bg-white border border-gray-300 shadow-sm p-8 mb-8" style={{borderRadius: '16px'}}>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">{config.icon}</span>
              <h3 className="font-bold text-black text-lg">{config.name}</h3>
              <span className="font-semibold text-gray-600">
                ({todayData.todos[key].filter((t: any) => t.completed).length}/{todayData.todos[key].length})
              </span>
            </div>
            
            <div className="flex gap-3 mb-6">
              <input
                type="text"
                placeholder={`${config.name} 추가...`}
                value={newTodos[key] || ''}
                onChange={(e) => setNewTodos({ ...newTodos, [key]: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTodo(key)}
                className="flex-1 px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 text-black"
                style={{borderRadius: '12px'}}
              />
              <button
                onClick={() => handleAddTodo(key)}
                className="bg-black text-white rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center flex-shrink-0"
                style={{width: '48px', height: '48px', minWidth: '48px', minHeight: '48px'}}
              >
                <Plus size={16} />
              </button>
            </div>
            
            <div className="space-y-3">
              {todayData.todos[key].map((todo: any) => (
                <div key={todo.id} className="flex items-center gap-3 p-4 border border-gray-300" style={{borderRadius: '12px'}}>
                  <button
                    onClick={() => toggleTodo(key, todo.id)}
                    className={`flex-shrink-0 w-6 h-6 border-2 flex items-center justify-center ${
                      todo.completed 
                        ? 'bg-black border-black text-white' 
                        : 'border-gray-300 hover:border-black'
                    }`}
                    style={{borderRadius: '6px'}}
                  >
                    {todo.completed && <Check size={14} />}
                  </button>
                  <span className={`flex-1 text-black ${todo.completed ? 'line-through text-gray-600' : ''}`}>
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(key, todo.id)}
                    className="text-gray-600 hover:text-black p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const ExpenseSection = () => {
    const [newExpense, setNewExpense] = useState({ category: '식비', amount: '', description: '' });
    const todayData = getTodayData();
    const categoryTotals = getExpensesByCategory();
    const totalExpense = Object.values(categoryTotals).reduce((sum: any, amount: any) => sum + amount, 0);

    const handleAddExpense = () => {
      addExpense(newExpense.category, parseInt(newExpense.amount) || 0, newExpense.description);
      setNewExpense({ category: '식비', amount: '', description: '' });
    };

    return (
      <div className="space-y-8">
        {/* 지출 입력 폼 */}
        <div className="bg-white border border-gray-300 shadow-sm p-8 mb-8" style={{borderRadius: '16px'}}>
          <h3 className="font-bold text-black text-lg mb-6 flex items-center gap-2">
            <DollarSign size={20} />
            지출 추가
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <select
              value={newExpense.category}
              onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
              className="px-4 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 text-black"
              style={{borderRadius: '12px', height: '54px'}}
            >
              {expenseCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="금액"
              value={newExpense.amount}
              onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
              className="px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 text-black"
              style={{borderRadius: '12px'}}
            />
            <input
              type="text"
              placeholder="설명 (선택사항)"
              value={newExpense.description}
              onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
              className="px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 text-black"
              style={{borderRadius: '12px'}}
            />
            <button
              onClick={handleAddExpense}
              className="bg-black text-white px-6 py-3 hover:bg-gray-800 transition-colors font-bold"
              style={{borderRadius: '12px'}}
            >
              추가
            </button>
          </div>
        </div>

        {/* 카테고리별 지출 현황 */}
        <div className="bg-white border border-gray-300 shadow-sm p-8 mb-8" style={{borderRadius: '16px'}}>
          <h3 className="font-bold text-black text-lg mb-6 flex items-center gap-2">
            <PieChart size={20} />
            이달의 지출 현황
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {expenseCategories.map(category => (
              <div key={category} className="text-center p-4 border border-gray-300" style={{borderRadius: '12px'}}>
                <div className="font-bold text-black">{category}</div>
                <div className="text-xl font-bold text-black">
                  {(categoryTotals[category] || 0).toLocaleString()}원
                </div>
            </div>
          ))}
          </div>
          <div className="text-center p-6 bg-black text-white" style={{borderRadius: '12px'}}>
            <div className="font-semibold">총 지출</div>
            <div className="text-2xl font-bold">{(totalExpense as number).toLocaleString()}원</div>
          </div>
        </div>

        {/* 지출 내역 */}
        <div className="bg-white border border-gray-300 shadow-sm p-8" style={{borderRadius: '16px'}}>
          <h3 className="font-bold text-black text-lg mb-6 flex items-center gap-2">
            <List size={20} />
            지출 내역
          </h3>
          <div className="space-y-6 max-h-80 overflow-y-auto">
            {todayData.expenses.length === 0 ? (
              <p className="text-gray-600 text-center py-8">아직 지출 내역이 없습니다.</p>
            ) : (
              todayData.expenses.map((expense: any) => (
                <div key={expense.id} className="flex items-center justify-between p-4 border border-gray-300" style={{borderRadius: '12px'}}>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-black">{expense.category}</span>
                      <span className="text-sm text-gray-600">
                        {new Date(expense.date).toLocaleDateString('ko-KR', {
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <div className="text-gray-600">{expense.description}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-black">{expense.amount.toLocaleString()}원</span>
                    <button
                      onClick={() => deleteExpense(expense.id)}
                      className="text-gray-600 hover:text-black p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-4" style={{backgroundColor: '#F9FAFB', minHeight: '100vh'}}>
      {/* 헤더 */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black mb-6 text-center">Daily Life Manager</h1>
        
        {/* 날짜 선택 */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <Calendar size={20} className="text-gray-600" />
          <input
            type="date"
            value={currentDate}
            onChange={(e) => setCurrentDate(e.target.value)}
            className="px-4 py-3 bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 text-black"
            style={{borderRadius: '12px'}}
          />
          <span className="font-semibold text-gray-600">
            {new Date(currentDate).toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              weekday: 'long'
            })}
          </span>
        </div>

        {/* 탭 메뉴 */}
        <div className="flex justify-center">
          <div className="flex bg-white border border-gray-300 p-2" style={{borderRadius: '16px'}}>
            <button
              onClick={() => setActiveTab('motto')}
              className={`px-4 py-3 transition-colors flex items-center gap-2 text-sm font-bold ${
                activeTab === 'motto' 
                  ? 'bg-black text-white' 
                  : 'text-black hover:bg-gray-100'
              }`}
              style={{borderRadius: '12px'}}
            >
              ✨
              오늘의 다짐
            </button>
            <button
              onClick={() => setActiveTab('timeTodo')}
              className={`px-4 py-3 transition-colors flex items-center gap-2 text-sm font-bold ${
                activeTab === 'timeTodo' 
                  ? 'bg-black text-white' 
                  : 'text-black hover:bg-gray-100'
              }`}
              style={{borderRadius: '12px'}}
            >
              🕐
              시간대별 일정
            </button>
            <button
              onClick={() => setActiveTab('todo')}
              className={`px-4 py-3 transition-colors flex items-center gap-2 text-sm font-bold ${
                activeTab === 'todo' 
                  ? 'bg-black text-white' 
                  : 'text-black hover:bg-gray-100'
              }`}
              style={{borderRadius: '12px'}}
            >
              <Check size={16} />
              카테고리별 할 일
            </button>
            <button
              onClick={() => setActiveTab('expense')}
              className={`px-4 py-3 transition-colors flex items-center gap-2 text-sm font-bold ${
                activeTab === 'expense' 
                  ? 'bg-black text-white' 
                  : 'text-black hover:bg-gray-100'
              }`}
              style={{borderRadius: '12px'}}
            >
              <Calculator size={16} />
              지출 관리
            </button>
          </div>
        </div>
      </div>

      {/* 콘텐츠 */}
      <div className="mb-6">
        {activeTab === 'motto' && <DailyMottoSection />}
        {activeTab === 'timeTodo' && <TimeBasedTodoSection />}
        {activeTab === 'todo' && <TodoSection />}
        {activeTab === 'expense' && <ExpenseSection />}
      </div>
    </div>
  );
};

export default TodoExpenseApp;