import { useState, useEffect } from 'react'
import './App.css'

function Task1() {
  const [name, setName] = useState('')

  useEffect(() => {
    if (name === '') {
      document.title = 'Portfolio'
    } else {
      document.title = name
    }
  }, [name])

  function handleChange(e) {
    setName(e.target.value)
  }

  return (
    <div>
      <h1>1-Vazifa: Document Title O'zgartirish</h1>
      <input
        type="text"
        value={name}
        onChange={handleChange}
        placeholder="Ismingizni kiriting"
      />
      <p>Hozirgi title: {name ? name : 'Portfolio'}</p>
    </div>
  )
}

function Task2() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let timerId = null

    if (isRunning) {
      timerId = setInterval(() => {
        setSeconds((prev) => prev + 1)
      }, 1000)
    }

    return () => {
      clearInterval(timerId)
    }
  }, [isRunning])

  function start() {
    setIsRunning(true)
  }

  function stop() {
    setIsRunning(false)
  }

  return (
    <div>
      <h1>2-Vazifa: Sekundomer</h1>
      <p>Vaqt: {seconds} soniya</p>
      <button onClick={start}>Boshlash</button>
      <button onClick={stop}>To'xtatish</button>
    </div>
  )
}

function Task3() {
  const [width, setWidth] = useState(window.innerWidth)
  const [height, setHeight] = useState(window.innerHeight)

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
      setHeight(window.innerHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div>
      <h1>3-Vazifa: Oyna O'lchami</h1>
      <p>Kenglik: {width}px</p>
      <p>Balandlik: {height}px</p>
    </div>
  )
}

function Task4() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data)
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [])

  if (isLoading) {
    return <h1>4-Vazifa: Yuklanmoqda...</h1>
  }

  if (error) {
    return (
      <div>
        <h1>4-Vazifa: Xatolik</h1>
        <p>{error}</p>
      </div>
    )
  }

  return (
    <div>
      <h1>4-Vazifa: Foydalanuvchilar</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name} — {user.email}</li>
        ))}
      </ul>
    </div>
  )
}

function Task5() {
  const [postId, setPostId] = useState(1)
  const [post, setPost] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    setIsLoading(true)
    setError(null)

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data)
        setIsLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setIsLoading(false)
      })
  }, [postId])

  function handleChange(e) {
    setPostId(Number(e.target.value))
  }

  return (
    <div>
      <h1>5-Vazifa: Post Qidirish</h1>
      <input
        type="number"
        value={postId}
        onChange={handleChange}
        min="1"
        max="100"
      />
      {isLoading && <p>Yuklanmoqda...</p>}
      {error && <p>Xatolik: {error}</p>}
      {post && (
        <div>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  )
}

function App() {
  const [currentTask, setCurrentTask] = useState(null)

  if (currentTask === 1) {
    return (
      <div>
        <Task1 />
        <br />
        <button onClick={() => { setCurrentTask(null); document.title = 'Portfolio' }}>
          ← Menyuga qaytish
        </button>
      </div>
    )
  }

  if (currentTask === 2) {
    return (
      <div>
        <Task2 />
        <br />
        <button onClick={() => { setCurrentTask(null); document.title = 'Portfolio' }}>
          ← Menyuga qaytish
        </button>
      </div>
    )
  }

  if (currentTask === 3) {
    return (
      <div>
        <Task3 />
        <br />
        <button onClick={() => { setCurrentTask(null); document.title = 'Portfolio' }}>
          ← Menyuga qaytish
        </button>
      </div>
    )
  }

  if (currentTask === 4) {
    return (
      <div>
        <Task4 />
        <br />
        <button onClick={() => { setCurrentTask(null); document.title = 'Portfolio' }}>
          ← Menyuga qaytish
        </button>
      </div>
    )
  }

  if (currentTask === 5) {
    return (
      <div>
        <Task5 />
        <br />
        <button onClick={() => { setCurrentTask(null); document.title = 'Portfolio' }}>
          ← Menyuga qaytish
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1>4-dars Vazifalar</h1>
      <ul>
        <li>
          <button onClick={() => setCurrentTask(1)}>
            1-Vazifa: Document Title
          </button>
        </li>
        <li>
          <button onClick={() => setCurrentTask(2)}>
            2-Vazifa: Sekundomer
          </button>
        </li>
        <li>
          <button onClick={() => setCurrentTask(3)}>
            3-Vazifa: Oyna O'lchami
          </button>
        </li>
        <li>
          <button onClick={() => setCurrentTask(4)}>
            4-Vazifa: Foydalanuvchilar
          </button>
        </li>
        <li>
          <button onClick={() => setCurrentTask(5)}>
            5-Vazifa: Post Qidirish
          </button>
        </li>
      </ul>
    </div>
  )
}

export default App
