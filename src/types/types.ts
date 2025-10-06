export interface CalculatorState {
  price: number
  qty: number
  amount: number
  counter: number
}

export type EventType = 'input' | 'submit' | 'response'

export interface Event {
  id: number
  type: EventType
  timestamp: number
  data: {
    field?: 'price' | 'qty' | 'amount'
    value?: number
    submitted?: CalculatorState
    response?: { success: boolean }
    localStorage?: CalculatorState | null
  }
}

export interface LocalStorageData {
  counter: number
  price: number
  qty: number
  amount: number
}
