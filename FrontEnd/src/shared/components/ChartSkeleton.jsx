import React from 'react'
import { Card, Placeholder } from 'react-bootstrap'

function ChartSkeleton() {
  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <Placeholder as={Card.Title} animation="glow">
          <Placeholder xs={6} />
        </Placeholder>
        <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Placeholder animation="glow" fluid style={{ width: '100%', height: '100%' }}>
            <Placeholder xs={12} style={{ height: '100%' }} />
          </Placeholder>
        </div>
      </Card.Body>
    </Card>
  )
}

export default ChartSkeleton
