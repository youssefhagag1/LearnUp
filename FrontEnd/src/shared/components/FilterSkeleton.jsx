import React from 'react'
import { Placeholder } from 'react-bootstrap'

function FilterSkeleton() {
  return (
    <div>
      <div>
        <div className='p-2 mb-4 border rounded-2'>
            <Placeholder xs={12} />
        </div>
        <div className='p-3 my-4 border rounded-2'>
        <Placeholder xs={6} className="mb-2" />
        <Placeholder xs={12} className="mb-3" />
        <Placeholder xs={12} className="mb-3" />
        <Placeholder xs={12} className="mb-3"/>
        <Placeholder xs={12} />
        </div>
        <div className='p-3 my-4 border rounded-2'>
        <Placeholder xs={6} className="mb-2" />
        <Placeholder xs={12} className="mb-3" />
        <Placeholder xs={12} className="mb-3" />
        <Placeholder xs={12} className="mb-3"/>
        <Placeholder xs={12} />
        </div>
        <div className='p-3 my-4 border rounded-2'>
        <Placeholder xs={6} className="mb-2" />
        <Placeholder xs={12} className="mb-3" />
        <Placeholder xs={12} className="mb-3" />
        <Placeholder xs={12} className="mb-3"/>
        <Placeholder xs={12} />
        </div>

      </div>
    </div>
  )
}

export default FilterSkeleton
