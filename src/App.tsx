import React, { useEffect } from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { BackBtn } from './components/BackBtn'
import { ForwBtn } from './components/ForwBtn'
import './index.css'
import PersonalDataForm from './pages/PersonalDataForm'
import AddressForm from './pages/AddressForm'
import LoanParamsForm from './pages/LoanParamsForm'
import { useCategoryStore } from './state/categoryStore'

type Step = {
  path: string
  element: React.ComponentType
}

function App() {
  const navigate = useNavigate()
  const location = useLocation()
  const { loadCategories } = useCategoryStore()

  // шаги мастера
  const steps: Step[] = [
    { path: 'personal', element: PersonalDataForm },
    { path: 'address', element: AddressForm },
    { path: 'loan', element: LoanParamsForm },
  ]

  // текущий путь и шаг
  const currentPath = location.pathname.replace('/', '') || 'personal'
  const currentIndex = steps.findIndex(step => step.path === currentPath)

  // предзагрузка категорий один раз
  useEffect(() => {
    void loadCategories()
  }, [loadCategories])

  // обработка события next-allowed (форма диспатчит сама)
  useEffect(() => {
    const handler = () => {
      if (currentIndex < steps.length - 1) {
        navigate(`/${steps[currentIndex + 1].path}`)
      }
    }
    window.addEventListener('next-allowed', handler)
    return () => window.removeEventListener('next-allowed', handler)
  }, [currentIndex, navigate])

  const goBack = () => {
    if (currentIndex > 0) navigate(`/${steps[currentIndex - 1].path}`)
  }

  return (
    <Container fluid className="app-container d-flex flex-column align-items-center p-0">
      <div className="app-scroll">
        <Row className="form-card g-0 border rounded-3 p-3 p-md-4 p-lg-5">
          <Col xs={12} className="p-0">
            <Routes>
              <Route path="/" element={<Navigate to="/personal" replace />} />
              {steps.map(step => (
                <Route
                  key={step.path}
                  path={`/${step.path}`}
                  element={<step.element />}
                />
              ))}
              <Route path="*" element={<Navigate to="/personal" replace />} />
            </Routes>
          </Col>
        </Row>
      </div>

      <div className="control-btn">
        {currentIndex > 0 && <BackBtn onClick={goBack} />}
        {currentIndex < steps.length - 1 && (
          <ForwBtn
            onClick={() => window.dispatchEvent(new Event('request-next'))}
          />
        )}
      </div>
    </Container>
  )
}

export default App