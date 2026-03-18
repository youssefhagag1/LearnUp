import React from 'react'
import { Card, Placeholder } from 'react-bootstrap'

function UserCardSkeleton() {
  return (
    <Card className="border shadow-sm">
      <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Placeholder animation="glow" fluid style={{ width: '100%', height: '100%' }}>
                  <Placeholder xs={12} style={{ height: '100%' }} />
                </Placeholder>
    </div>
      <Card.Body>
        <Placeholder as={Card.Title} animation="glow">
          <Placeholder xs={8} />
        </Placeholder>
        <Placeholder animation="glow">
          <Placeholder xs={7} />
        </Placeholder>
        <div className='d-flex gap-2 mt-3'>
          <Placeholder animation="glow">
            <Placeholder xs={6} />
          </Placeholder>
          <Placeholder animation="glow">
            <Placeholder xs={5} />
          </Placeholder>
        </div>
      </Card.Body>
    </Card>
  )
}

export default UserCardSkeleton
